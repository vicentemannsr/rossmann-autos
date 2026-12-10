import { useState } from "react";
import { Banknote, Handshake, ClipboardCheck, Clock, ShieldCheck, FileText, Wrench, MessageCircle, Camera, Check } from "lucide-react";

/* Página "Vende tu auto": formulario de captación (compra directa o consignación).
   El formulario arma un mensaje y abre WhatsApp de Rossmann con los datos listos,
   para que el cliente lo envíe y adjunte fotos en el mismo chat. */

const WHATSAPP_NUM = "56994870009";

const F = {
  cond: "'Barlow Condensed', sans-serif",
  sans: "'Inter', sans-serif",
  mono: "'JetBrains Mono', monospace",
};

const inputStyle = (C) => ({
  fontFamily: F.sans, padding: "12px 14px", border: `1.5px solid ${C.chrome}`,
  borderRadius: 3, fontSize: 14.5, outline: "none", width: "100%", background: C.white, color: C.black,
});

function Label({ children, C }) {
  return (
    <span style={{ fontFamily: F.mono, fontSize: 10.5, letterSpacing: 1, textTransform: "uppercase", color: C.steel, display: "block", marginBottom: 6 }}>
      {children}
    </span>
  );
}

function Choice({ options, value, onChange, C }) {
  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {options.map((o) => {
        const active = value === o;
        return (
          <button type="button" key={o} onClick={() => onChange(o)} style={{
            fontFamily: F.sans, fontSize: 13.5, padding: "9px 14px", borderRadius: 3, cursor: "pointer",
            border: `1.5px solid ${active ? C.blueBright : C.chrome}`,
            background: active ? C.blueBright : C.white, color: active ? C.white : C.black,
            transition: "all .15s ease",
          }}>{o}</button>
        );
      })}
    </div>
  );
}

const PASOS = [
  { icon: ClipboardCheck, t: "Cuéntanos de tu auto", d: "Completa el formulario en 2 minutos y envíanos unas fotos por WhatsApp." },
  { icon: Clock, t: "Oferta en 24 horas", d: "Lo tasamos con referencias reales de mercado y te respondemos con una propuesta concreta." },
  { icon: Handshake, t: "Tú eliges", d: "Te lo compramos directo o lo consignamos para que saques más. Sin compromiso." },
];

const OPCIONES = [
  {
    icon: Banknote,
    t: "Compra directa",
    sub: "Para vender rápido",
    items: [
      "Te hacemos una oferta concreta por tu auto",
      "Pago por transferencia al firmar",
      "Nosotros gestionamos la transferencia de dominio",
      "Sin publicar ni recibir llamadas de desconocidos",
    ],
  },
  {
    icon: Handshake,
    t: "Consignación",
    sub: "Para sacar el mejor precio",
    destacado: true,
    items: [
      "Publicamos tu auto en ChileAutos, redes y nuestra web",
      "Física (en nuestras instalaciones) o 100% virtual",
      "Atendemos a los interesados y los test drive",
      "Ofrecemos financiamiento y parte de pago al comprador",
    ],
  },
];

const RAZONES = [
  { icon: ShieldCheck, t: "Proceso seguro", d: "Contrato por escrito y pago por transferencia bancaria. Nada de efectivo ni sorpresas." },
  { icon: FileText, t: "Trámites incluidos", d: "Transferencia, TAG y papeles: nos encargamos de todo con nuestros partners." },
  { icon: Wrench, t: "Expertos en Volvo", d: "Conocemos los autos por dentro. Tasamos con criterio mecánico, no solo con una tabla." },
];

const FAQ = [
  { q: "¿Tiene algún costo pedir la oferta?", a: "No. La tasación y la oferta no tienen costo ni te comprometen a nada." },
  { q: "¿Qué autos reciben?", a: "Autos, SUV y camionetas en buen estado, de todas las marcas. Si tienes dudas, escríbenos igual." },
  { q: "¿Y si mi auto tiene crédito o prenda?", a: "Cuéntanos en el formulario y vemos contigo cómo resolverlo antes de la venta." },
  { q: "¿Tengo que llevar el auto?", a: "Para la oferta inicial bastan los datos y las fotos. Después coordinamos una revisión, en nuestra oficina o donde te acomode." },
];

const VACIO = {
  marca: "", modelo: "", version: "", año: "", km: "", patente: "",
  estado: "", dueños: "", mantenciones: "", prenda: "",
  preferencia: "Quiero ambas opciones", nombre: "", telefono: "", comuna: "", comentarios: "",
};

export default function VendeTuAuto({ C, Eyebrow, Reveal, Button }) {
  const [f, setF] = useState(VACIO);
  const [enviado, setEnviado] = useState(false);
  const [error, setError] = useState("");
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e?.target ? e.target.value : e }));

  const irAlFormulario = () => document.getElementById("form-vende")?.scrollIntoView({ behavior: "smooth", block: "start" });

  const enviar = (e) => {
    e.preventDefault();
    if (!f.estado) { setError("Indica el estado general del auto."); return; }
    setError("");
    const lineas = [
      "Hola Rossmann, quiero una oferta por mi auto 🚗",
      "",
      `Auto: ${f.marca} ${f.modelo}${f.version ? " " + f.version : ""} ${f.año}`,
      `Kilometraje: ${f.km} km`,
      f.patente ? `Patente: ${f.patente.toUpperCase()}` : null,
      `Estado: ${f.estado}`,
      f.dueños ? `Dueños: ${f.dueños}` : null,
      f.mantenciones ? `Mantenciones al día: ${f.mantenciones}` : null,
      f.prenda ? `Crédito/prenda vigente: ${f.prenda}` : null,
      `Me interesa: ${f.preferencia}`,
      f.comentarios ? `Comentarios: ${f.comentarios}` : null,
      "",
      `Nombre: ${f.nombre}`,
      `Teléfono: ${f.telefono}`,
      f.comuna ? `Comuna: ${f.comuna}` : null,
      "",
      "A continuación les envío fotos del auto.",
    ].filter((l) => l !== null);
    const texto = encodeURIComponent(lineas.join("\n"));
    window.open(`https://wa.me/${WHATSAPP_NUM}?text=${texto}`, "_blank");
    setEnviado(true);
  };

  const inp = inputStyle(C);

  return (
    <>
      {/* Hero */}
      <section style={{ background: C.black, padding: "0 24px" }}>
        <div className="two-col-grid" style={{ maxWidth: 1080, margin: "0 auto", padding: "130px 0 70px", gap: 50, alignItems: "center" }}>
          <Reveal>
            <Eyebrow>Vende tu auto</Eyebrow>
            <h1 style={{ fontFamily: F.cond, fontWeight: 700, fontSize: "clamp(36px, 5.5vw, 64px)", color: C.white, lineHeight: 1.02, textTransform: "uppercase", margin: 0 }}>
              Te compramos tu auto. <span style={{ color: C.blueBright }}>Oferta en 24 horas.</span>
            </h1>
            <p style={{ fontFamily: F.sans, color: "rgba(255,255,255,0.68)", fontSize: 16.5, lineHeight: 1.6, marginTop: 18, maxWidth: 500 }}>
              Cuéntanos de tu vehículo y te respondemos con una oferta real: compra directa si
              quieres venderlo ya, o consignación si prefieres sacar el mejor precio. Sin costo y sin compromiso.
            </p>
            <div style={{ display: "flex", gap: 14, marginTop: 28, flexWrap: "wrap" }}>
              <Button variant="primary" onClick={irAlFormulario}>Quiero mi oferta</Button>
              <Button variant="outline" icon={false} onClick={() => window.open(`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent("Hola Rossmann, quiero vender mi auto")}`, "_blank")}>
                Escribir por WhatsApp
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div style={{ display: "flex", flexDirection: "column", gap: 1, background: "rgba(255,255,255,0.08)", borderRadius: 4, overflow: "hidden" }}>
              {PASOS.map((p, i) => (
                <div key={i} style={{ background: "#141414", padding: "22px 24px", display: "flex", gap: 18, alignItems: "flex-start" }}>
                  <div style={{ fontFamily: F.mono, color: C.blueBright, fontSize: 13, paddingTop: 3 }}>0{i + 1}</div>
                  <div>
                    <h3 style={{ fontFamily: F.cond, fontSize: 21, textTransform: "uppercase", color: C.white, margin: "0 0 4px" }}>{p.t}</h3>
                    <p style={{ fontFamily: F.sans, fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 1.55, margin: 0 }}>{p.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Dos opciones */}
      <section style={{ background: C.paper, padding: "80px 24px" }}>
        <div style={{ maxWidth: 1080, margin: "0 auto" }}>
          <Reveal>
            <Eyebrow>Dos caminos</Eyebrow>
            <h2 style={{ fontFamily: F.cond, fontSize: 40, textTransform: "uppercase", color: C.black, margin: "0 0 36px" }}>
              Tú decides cómo vender
            </h2>
          </Reveal>
          <div className="two-col-grid" style={{ gap: 22 }}>
            {OPCIONES.map((o, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div style={{
                  background: o.destacado ? C.blue : C.white, border: `1px solid ${o.destacado ? C.blue : C.chrome}`,
                  borderRadius: 4, padding: 32, height: "100%",
                }}>
                  <o.icon size={28} color={o.destacado ? C.white : C.blueBright} strokeWidth={1.6} />
                  <h3 style={{ fontFamily: F.cond, fontSize: 28, textTransform: "uppercase", margin: "16px 0 2px", color: o.destacado ? C.white : C.black }}>{o.t}</h3>
                  <div style={{ fontFamily: F.mono, fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: o.destacado ? "rgba(255,255,255,0.7)" : C.steel, marginBottom: 20 }}>{o.sub}</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {o.items.map((it, j) => (
                      <div key={j} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                        <Check size={17} color={o.destacado ? C.white : C.blueBright} style={{ flexShrink: 0, marginTop: 2 }} />
                        <span style={{ fontFamily: F.sans, fontSize: 14.5, lineHeight: 1.5, color: o.destacado ? "rgba(255,255,255,0.9)" : C.black }}>{it}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <p style={{ fontFamily: F.sans, fontSize: 14, color: C.steel, marginTop: 20, textAlign: "center" }}>
            ¿No sabes cuál te conviene? Pide las dos ofertas y compáralas.
          </p>
        </div>
      </section>

      {/* Formulario */}
      <section id="form-vende" style={{ background: C.white, padding: "80px 24px", borderTop: `1px solid ${C.chrome}` }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <Reveal>
            <Eyebrow>Tu oferta</Eyebrow>
            <h2 style={{ fontFamily: F.cond, fontSize: 40, textTransform: "uppercase", color: C.black, margin: "0 0 8px" }}>
              Cuéntanos de tu auto
            </h2>
            <p style={{ fontFamily: F.sans, fontSize: 14.5, color: C.steel, margin: "0 0 30px", lineHeight: 1.6 }}>
              Al enviar se abrirá WhatsApp con tus datos listos. Solo presiona enviar y adjunta unas fotos
              (exterior, interior y tablero con el kilometraje) en el mismo chat.
            </p>
          </Reveal>

          {enviado ? (
            <div style={{ background: C.paper, border: `1px solid ${C.chrome}`, borderRadius: 4, padding: "40px 28px", textAlign: "center" }}>
              <MessageCircle size={38} color={C.blueBright} style={{ margin: "0 auto 14px" }} />
              <h3 style={{ fontFamily: F.cond, fontSize: 26, textTransform: "uppercase", color: C.black, margin: "0 0 8px" }}>¡Listo! Te llevamos a WhatsApp</h3>
              <p style={{ fontFamily: F.sans, color: C.steel, fontSize: 14.5, lineHeight: 1.6, maxWidth: 480, margin: "0 auto" }}>
                Envía el mensaje y adjunta las fotos de tu auto. Te respondemos con la oferta dentro de 24 horas hábiles.
                Si WhatsApp no se abrió, escríbenos al +56 9 9487 0009.
              </p>
              <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 18, color: C.steel, fontFamily: F.sans, fontSize: 13 }}>
                <Camera size={16} /> Tip: 4–6 fotos con buena luz bastan para una primera oferta.
              </div>
              <div style={{ marginTop: 24 }}>
                <Button variant="outlineDark" icon={false} onClick={() => { setF(VACIO); setEnviado(false); }}>Cotizar otro auto</Button>
              </div>
            </div>
          ) : (
            <form onSubmit={enviar} style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <div className="vende-grid">
                <label><Label C={C}>Marca *</Label><input required style={inp} placeholder="Ej: Volvo" value={f.marca} onChange={set("marca")} /></label>
                <label><Label C={C}>Modelo *</Label><input required style={inp} placeholder="Ej: XC60" value={f.modelo} onChange={set("modelo")} /></label>
                <label><Label C={C}>Versión</Label><input style={inp} placeholder="Ej: T5 Momentum" value={f.version} onChange={set("version")} /></label>
                <label><Label C={C}>Año *</Label><input required style={inp} inputMode="numeric" placeholder="Ej: 2019" value={f.año} onChange={set("año")} /></label>
                <label><Label C={C}>Kilometraje *</Label><input required style={inp} inputMode="numeric" placeholder="Ej: 65.000" value={f.km} onChange={set("km")} /></label>
                <label><Label C={C}>Patente</Label><input style={inp} placeholder="Opcional, nos ayuda a tasar" value={f.patente} onChange={(e) => set("patente")(e.target.value.toUpperCase())} /></label>
              </div>

              <div>
                <Label C={C}>Estado general *</Label>
                <Choice C={C} options={["Impecable", "Bueno", "Con detalles"]} value={f.estado} onChange={set("estado")} />
              </div>
              <div className="vende-grid">
                <div><Label C={C}>Dueños</Label><Choice C={C} options={["1", "2", "3 o más"]} value={f.dueños} onChange={set("dueños")} /></div>
                <div><Label C={C}>Mantenciones al día</Label><Choice C={C} options={["Sí", "No", "No sé"]} value={f.mantenciones} onChange={set("mantenciones")} /></div>
                <div><Label C={C}>¿Tiene crédito o prenda?</Label><Choice C={C} options={["No", "Sí"]} value={f.prenda} onChange={set("prenda")} /></div>
              </div>
              <div>
                <Label C={C}>¿Qué te interesa?</Label>
                <Choice C={C} options={["Compra directa", "Consignación", "Quiero ambas opciones"]} value={f.preferencia} onChange={set("preferencia")} />
              </div>

              <div className="vende-grid">
                <label><Label C={C}>Nombre *</Label><input required style={inp} value={f.nombre} onChange={set("nombre")} /></label>
                <label><Label C={C}>WhatsApp / teléfono *</Label><input required type="tel" style={inp} placeholder="+56 9 ..." value={f.telefono} onChange={set("telefono")} /></label>
                <label><Label C={C}>Comuna</Label><input style={inp} placeholder="Ej: Lo Barnechea" value={f.comuna} onChange={set("comuna")} /></label>
              </div>
              <label>
                <Label C={C}>Comentarios</Label>
                <textarea rows={3} style={{ ...inp, resize: "vertical" }} placeholder="Detalles, extras, choques, lo que quieras contarnos" value={f.comentarios} onChange={set("comentarios")} />
              </label>

              {error && <div style={{ fontFamily: F.sans, fontSize: 13.5, color: "#B42318" }}>{error}</div>}
              <Button variant="primary" icon={false} style={{ justifyContent: "center" }}>
                <span style={{ width: "100%", textAlign: "center" }}>Enviar y recibir mi oferta</span>
              </Button>
              <p style={{ fontFamily: F.sans, fontSize: 12.5, color: C.steel, margin: 0, textAlign: "center" }}>
                Sin costo ni compromiso. Tus datos solo se usan para responder tu solicitud.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* Por qué Rossmann */}
      <section style={{ background: C.paper, padding: "80px 24px" }}>
        <div style={{ maxWidth: 1080, margin: "0 auto" }}>
          <Reveal>
            <Eyebrow>Por qué Rossmann</Eyebrow>
            <h2 style={{ fontFamily: F.cond, fontSize: 40, textTransform: "uppercase", color: C.black, margin: "0 0 36px" }}>
              Vender sin dolores de cabeza
            </h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 1, background: C.chrome }}>
            {RAZONES.map((r, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div style={{ background: C.white, padding: 30, height: "100%" }}>
                  <r.icon size={26} color={C.blueBright} strokeWidth={1.6} />
                  <h3 style={{ fontFamily: F.cond, fontSize: 22, textTransform: "uppercase", margin: "16px 0 8px", color: C.black }}>{r.t}</h3>
                  <p style={{ fontFamily: F.sans, color: C.steel, fontSize: 14.5, lineHeight: 1.6, margin: 0 }}>{r.d}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div style={{ marginTop: 60, maxWidth: 760 }}>
            <Reveal>
              <h3 style={{ fontFamily: F.cond, fontSize: 28, textTransform: "uppercase", color: C.black, margin: "0 0 18px" }}>Preguntas frecuentes</h3>
            </Reveal>
            {FAQ.map((q, i) => (
              <details key={i} style={{ borderTop: `1px solid ${C.chrome}`, padding: "16px 0" }}>
                <summary style={{ fontFamily: F.sans, fontWeight: 600, fontSize: 15, color: C.black, cursor: "pointer" }}>{q.q}</summary>
                <p style={{ fontFamily: F.sans, fontSize: 14.5, color: C.steel, lineHeight: 1.6, margin: "10px 0 0" }}>{q.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section style={{ background: C.blue, padding: "70px 24px", textAlign: "center" }}>
        <Reveal>
          <h2 style={{ fontFamily: F.cond, fontSize: 34, color: C.white, textTransform: "uppercase", margin: 0 }}>¿Cuánto vale tu auto?</h2>
          <p style={{ fontFamily: F.sans, color: "rgba(255,255,255,0.75)", marginTop: 10, fontSize: 16 }}>Pide tu oferta hoy. Te respondemos en 24 horas.</p>
          <div style={{ marginTop: 26 }}>
            <Button variant="dark" onClick={irAlFormulario}>Quiero mi oferta</Button>
          </div>
        </Reveal>
      </section>

      <style>{`
        .vende-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
        .vende-grid > * { min-width: 0; }
        @media (max-width: 760px) { .vende-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 480px) { .vende-grid { grid-template-columns: 1fr; } }
      `}</style>
    </>
  );
}
