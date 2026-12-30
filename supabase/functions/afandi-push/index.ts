// إشعارات الجوال للأفندي: المفتاح العام، إشعار تجريبي، وإشعارات الأحداث.
// المرسل يُحدد من جلسته، والمستلم يُحسب هنا من قاعدة البيانات، فلا يستطيع أحد إرسال إشعار لمن لا علاقة له به.
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
import webpush from "npm:web-push@3.6.7";
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type" };
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...cors, "Content-Type": "application/json" } });
const cut = (t: string, n = 60) => (t || "").length > n ? t.slice(0, n) + "…" : (t || "");
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const url = Deno.env.get("SUPABASE_URL")!, svc = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const db = createClient(url, svc);
    const vdb = createClient(url, svc, { db: { schema: "estirdad" } });
    const { data: vk } = await vdb.rpc("get_vapid");
    if (!vk?.vapid_public) return json({ error: "not configured" }, 503);
    const body = await req.json().catch(() => ({}));
    const action = body.action || "key";
    if (action === "key") return json({ key: vk.vapid_public });
    const user = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: req.headers.get("Authorization") || "" } } });
    const { data: { user: u } } = await user.auth.getUser();
    if (!u) return json({ error: "غير مسموح" }, 401);
    webpush.setVapidDetails("mailto:info@itqanbs.sa", vk.vapid_public, vk.vapid_private);
    const admins = async () => ((await db.from("afandi_admins").select("user_id")).data || []).map((x: any) => x.user_id);
    const isAdmin = async () => (await admins()).includes(u.id);
    const send = async (ids: string[], msg: Record<string, string>) => {
      ids = [...new Set(ids.filter(Boolean))].filter((x) => x !== u.id || action === "test");
      if (!ids.length) return 0;
      const { data: subs } = await db.from("afandi_push").select("endpoint,p256dh,auth").in("user_id", ids);
      let n = 0; const payload = JSON.stringify(msg);
      await Promise.all((subs || []).map(async (x: any) => {
        try { await webpush.sendNotification({ endpoint: x.endpoint, keys: { p256dh: x.p256dh, auth: x.auth } }, payload); n++; }
        catch (e: any) { if (e?.statusCode === 404 || e?.statusCode === 410) await db.from("afandi_push").delete().eq("endpoint", x.endpoint); }
      }));
      return n;
    };
    const id = body.id;
    if (action === "test") return json({ sent: await send([u.id], { title: "الأفندي — إشعار تجريبي", body: "الإشعارات تعمل على هذا الجهاز ✅", url: "/#home", tag: "test" }) });
    if (action === "inq_new") {
      const { data: i } = await db.from("afandi_inquiries").select("id,investor,from_name,kind,opp:afandi_opps(id,title,owner)").eq("id", id).single();
      if (!i || i.investor !== u.id) return json({ error: "غير مسموح" }, 403);
      return json({ sent: await send([(i.opp as any)?.owner], { title: "طلب اهتمام جديد بفرصتك", body: `${i.from_name || "مستثمر"} مهتم بـ«${cut((i.opp as any)?.title)}»${i.kind ? " · " + i.kind : ""}`, url: "/#inbox", tag: "inq-" + i.id }) });
    }
    if (action === "inq_status") {
      const { data: i } = await db.from("afandi_inquiries").select("id,investor,status,opp:afandi_opps(id,title,owner)").eq("id", id).single();
      if (!i || (i.opp as any)?.owner !== u.id) return json({ error: "غير مسموح" }, 403);
      const ok = i.status === "مقبول للتواصل";
      if (!["مقبول للتواصل", "غير مناسب", "قيد التواصل"].includes(i.status)) return json({ sent: 0 });
      return json({ sent: await send([i.investor], { title: ok ? "قُبل طلب تواصلك ✅" : i.status === "قيد التواصل" ? "صاحب الفرصة يتواصل معك" : "تحديث على طلبك", body: `«${cut((i.opp as any)?.title)}»: ${ok ? "يمكنك الآن رؤية بيانات التواصل" : i.status}`, url: "/#requests", tag: "inq-" + i.id }) });
    }
    if (action === "opp_review") {
      if (!(await isAdmin())) return json({ error: "غير مسموح" }, 403);
      const { data: o } = await db.from("afandi_opps").select("id,title,owner,status,reject_note").eq("id", id).single();
      if (!o || !["published", "rejected", "paused"].includes(o.status)) return json({ sent: 0 });
      const t = { published: ["نُشرت فرصتك في السوق 🎉", "أصبحت ظاهرة للمستثمرين الآن"], rejected: ["فرصتك تحتاج تعديلاً", o.reject_note || "راجع ملاحظات الإدارة ثم أعد الإرسال"], paused: ["أُوقفت فرصتك مؤقتاً", "تواصل مع إدارة الأفندي للتفاصيل"] }[o.status as "published"];
      return json({ sent: await send([o.owner], { title: t[0], body: `«${cut(o.title)}»: ${cut(t[1], 90)}`, url: o.status === "published" ? `/#opp-${o.id}` : "/#my-opps", tag: "opp-" + o.id }) });
    }
    if (action === "opp_submit") {
      const { data: o } = await db.from("afandi_opps").select("id,title,owner,status,type,city").eq("id", id).single();
      if (!o || o.owner !== u.id || o.status !== "pending") return json({ sent: 0 });
      return json({ sent: await send(await admins(), { title: "فرصة جديدة تنتظر مراجعتك", body: `«${cut(o.title)}» · ${o.type || ""}${o.city ? " · " + o.city : ""}`, url: "/#review", tag: "rev-" + o.id }) });
    }
    if (action === "report_new") {
      const { data: r } = await db.from("afandi_reports").select("id,reporter,reason,opp:afandi_opps(title)").eq("id", id).single();
      if (!r || r.reporter !== u.id) return json({ error: "غير مسموح" }, 403);
      return json({ sent: await send(await admins(), { title: "بلاغ جديد على فرصة", body: `«${cut((r.opp as any)?.title)}»: ${cut(r.reason, 80)}`, url: "/#reports", tag: "rep-" + r.id }) });
    }
    if (action === "pitch_new") {
      const { data: p } = await db.from("afandi_pitches").select("id,owner,investor,opp:afandi_opps(title)").eq("id", id).single();
      if (!p || p.owner !== u.id) return json({ error: "غير مسموح" }, 403);
      return json({ sent: await send([p.investor], { title: "عرض فرصة جديد لك", body: `صاحب فرصة يعرض عليك «${cut((p.opp as any)?.title)}»`, url: "/#pitches", tag: "pitch-" + p.id }) });
    }
    if (action === "incub_new") {
      const { data: a } = await db.from("afandi_incub").select("id,applicant,name,sector").eq("id", id).single();
      if (!a || a.applicant !== u.id) return json({ error: "غير مسموح" }, 403);
      return json({ sent: await send(await admins(), { title: "طلب احتضان جديد", body: `${cut(a.name)}${a.sector ? " · " + a.sector : ""}`, url: "/#incubation", tag: "inc-" + a.id }) });
    }
    return json({ error: "إجراء غير معروف" }, 400);
  } catch (e) { return json({ error: String((e as Error)?.message || e) }, 500); }
});
