(() => {
 const url="https://raw.githubusercontent.com/mitty93-lang/2026-Showcase-SynthicsoftLabs/main/portfolio-stats.json";
 const apply = d => {
  if (d.schema !== "synthicsoftlabs.showcase.archive-stats.v1" || !Number.isInteger(d.archive_records) || d.archive_records < 0 || !Number.isInteger(d.doi_references) || !Number.isInteger(d.historical_work_families) || !Number.isFinite(Date.parse(d.as_of))) return;
  document.querySelectorAll("[data-archive-stat]").forEach(el => {
    const n=d[el.dataset.archiveStat]; if(Number.isInteger(n)&&n>=0) el.textContent=n.toLocaleString("en-US");
  });
  const date=document.getElementById("archive-date");if(date) date.textContent="Latest verified archive edition: "+new Date(d.as_of).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric",timeZone:"UTC"})+".";
  const link=document.getElementById("archive-current-link");
  if(link && typeof d.archive_url==="string") { try {const u=new URL(d.archive_url); if(u.protocol==="https:" && u.hostname.endsWith(".pagey.site")) link.href=u.href;}catch(_){} }
 };
 fetch(url,{cache:"no-store",credentials:"omit"}).then(r=>r.ok?r.json():Promise.reject()).then(apply).catch(()=>{});
})();