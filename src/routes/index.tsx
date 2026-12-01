import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  useEffect(() => {
    const p = document.querySelector('.tg');
    if (!p || (window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches)) return;
    const t = p.textContent || '';
    p.setAttribute('aria-label', t);
    (p as HTMLElement).style.minHeight = (p as HTMLElement).offsetHeight + 'px';
    p.textContent = '';
    
    const s = document.createElement('style');
    s.textContent = '.tg.tw::after{content:"▍";margin-left:2px;opacity:.8;animation:twb .8s steps(1) infinite}@keyframes twb{50%{opacity:0}}';
    document.head.appendChild(s);
    p.className += ' tw';
    
    let i = 0;
    function n() {
      i++;
      p!.textContent = t.slice(0, i);
      if (i < t.length) setTimeout(n, 26 + Math.random() * 34);
      else p!.className = p!.className.replace(' tw', '');
    }
    const timer = setTimeout(n, 500);
    return () => {
      clearTimeout(timer);
      if (s.parentNode) s.parentNode.removeChild(s);
    };
  }, []);

  return (
    <div className="bg-[#F2F2F2] text-[#0f2747] min-h-screen font-sans selection:bg-[#2794FF] selection:text-white">
      <style>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        .w { max-width: 480px; margin: 0 auto; padding-bottom: 96px; }
        .hero {
          background: #16417F url("data:image/svg+xml,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%200%20400%20260'%20preserveAspectRatio%3D'none'%3E%3Crect%20width%3D'400'%20height%3D'260'%20fill%3D'%2316417F'%2F%3E%3Cpolygon%20points%3D'0%2C260%200%2C120%20400%2C40%20400%2C260'%20fill%3D'%23256BD1'%2F%3E%3Cpolygon%20points%3D'170%2C260%20400%2C80%20400%2C260'%20fill%3D'%232794FF'%20opacity%3D'.85'%2F%3E%3Cpolygon%20points%3D'250%2C0%20400%2C0%20400%2C70'%20fill%3D'%232794FF'%20opacity%3D'.5'%2F%3E%3C%2Fsvg%3E") center/cover;
          color: #fff;
          text-align: center;
          padding: 34px 20px 74px;
          border-radius: 0 0 36px 36px;
        }
        .av {
          width: 116px;
          height: 116px;
          border-radius: 50%;
          margin: 0 auto 14px;
          border: 4px solid #fff;
          overflow: hidden;
          background: linear-gradient(135deg,#2794FF,#16417F);
          display: grid;
          place-items: center;
          font-weight: 800;
          font-size: 40px;
          box-shadow: 0 10px 30px rgba(0,0,0,.35);
        }
        .av img { width: 100%; height: 100%; object-fit: cover; }
        h1 { margin: 0; font-size: 27px; line-height: 1.15; font-weight: 800; }
        .bdg { display: inline-flex; gap: 6px; align-items: center; margin: 12px 0 0; padding: 7px 13px; border-radius: 99px; background: rgba(255,255,255,.14); border: 1px solid rgba(255,255,255,.32); font-size: 12.5px; font-weight: 700; }
        .tg { margin: 16px auto 0; max-width: 350px; font-size: 18px; font-weight: 700; line-height: 1.35; }
        .lc { margin: 10px 0 0; font-size: 13.5px; opacity: .85; }
        .cta { margin: -46px 16px 0; position: relative; display: grid; gap: 10px; }
        .bt {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          min-height: 54px;
          padding: 14px 18px;
          border-radius: 16px;
          font-weight: 800;
          text-decoration: none;
          font-size: 16px;
          box-shadow: 0 8px 22px rgba(15,39,71,.2);
          cursor: pointer;
        }
        .b1 { background: #25D366; color: #06301a; }
        .b2 { background: #fff; color: #16417F; }
        .b3 { background: #16417F; color: #fff; }
        .row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .row .bt { font-size: 14.5px; padding: 12px 10px; }
        section { padding: 34px 18px 0; }
        h2 { font-size: 22px; margin: 0 0 6px; font-weight: 800; color: #16417F; line-height: 1.2; }
        .sub { margin: 0 0 16px; color: #4a5f80; }
        .gr { display: grid; gap: 12px; }
        .cd { background: #fff; border-radius: 18px; padding: 16px; display: flex; gap: 14px; align-items: flex-start; box-shadow: 0 4px 16px rgba(15,39,71,.07); }
        .cd i { font-style: normal; font-size: 28px; line-height: 1; flex: none; }
        .cd b { display: block; color: #16417F; margin-bottom: 2px; }
        .cd span { color: #4a5f80; font-size: 14.5px; }
        .st { counter-reset: s; display: grid; gap: 12px; }
        .st div { position: relative; background: #fff; border-radius: 18px; padding: 16px 16px 16px 66px; box-shadow: 0 4px 16px rgba(15,39,71,.07); }
        .st div::before { counter-increment: s; content: counter(s); position: absolute; left: 16px; top: 16px; width: 36px; height: 36px; border-radius: 50%; background: #2794FF; color: #fff; display: grid; place-items: center; font-weight: 800; }
        .st b { display: block; color: #16417F; }
        .st span { color: #4a5f80; font-size: 14.5px; }
        .exs { display: flex; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 4px 2px 14px; margin: 0 -18px; padding-left: 18px; padding-right: 18px; }
        .ex { flex: 0 0 206px; scroll-snap-align: start; background: #fff; border-radius: 22px; overflow: hidden; box-shadow: 0 8px 24px rgba(15,39,71,.12); }
        .exh { color: #fff; padding: 22px 14px 16px; text-align: center; }
        .exe { display: grid; place-items: center; width: 52px; height: 52px; margin: 0 auto 8px; border-radius: 50%; background: rgba(255,255,255,.22); font-size: 26px; }
        .exh b { font-size: 15px; }
        .exb { display: grid; gap: 6px; padding: 12px; }
        .exb i { font-style: normal; font-size: 12.5px; font-weight: 700; text-align: center; padding: 8px; border-radius: 12px; background: #eef3fa; color: #16417F; }
        .ex small { display: block; text-align: center; padding: 0 12px 14px; color: #6b7f9e; font-weight: 600; }
        .calc { display: grid; gap: 10px; }
        .calc div { background: #fff; border-radius: 18px; padding: 14px 16px; display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; box-shadow: 0 4px 16px rgba(15,39,71,.07); }
        .calc span { font-weight: 700; color: #4a5f80; }
        .calc b { font-size: 20px; color: #16417F; }
        .calc small { width: 100%; color: #6b7f9e; font-size: 12.5px; }
        .calc .liq { background: #16417F; }
        .calc .liq span, .calc .liq b { color: #fff; }
        .calc .liq b { font-size: 26px; }
        .nt { margin: 12px 0 0; color: #4a5f80; font-size: 13.5px; }
        details { background: #fff; border-radius: 16px; margin: 0 0 10px; box-shadow: 0 4px 16px rgba(15,39,71,.06); }
        summary { cursor: pointer; padding: 15px 16px; font-weight: 700; color: #16417F; list-style: none; display: flex; justify-content: space-between; gap: 10px; }
        summary::-webkit-details-marker { display: none; }
        summary::after { content: "+"; font-size: 22px; line-height: 1; }
        details[open] summary::after { content: "−"; }
        details p { margin: 0; padding: 0 16px 16px; color: #4a5f80; font-size: 14.5px; }
        .fim {
          margin: 34px 16px 0;
          background: #16417F url("data:image/svg+xml,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%200%20400%20260'%20preserveAspectRatio%3D'none'%3E%3Crect%20width%3D'400'%20height%3D'260'%20fill%3D'%2316417F'%2F%3E%3Cpolygon%20points%3D'0%2C260%200%2C120%20400%2C40%20400%2C260'%20fill%3D'%23256BD1'%2F%3E%3Cpolygon%20points%3D'170%2C260%20400%2C80%20400%2C260'%20fill%3D'%232794FF'%20opacity%3D'.85'%2F%3E%3Cpolygon%20points%3D'250%2C0%20400%2C0%20400%2C70'%20fill%3D'%232794FF'%20opacity%3D'.5'%2F%3E%3C%2Fsvg%3E") center/cover;
          color: #fff;
          border-radius: 26px;
          padding: 26px 18px;
          text-align: center;
        }
        .fim h2 { color: #fff; }
        .fim p { margin: 0 0 16px; opacity: .9; }
        footer { padding: 30px 18px 0; text-align: center; color: #6b7f9e; font-size: 12.5px; line-height: 1.7; }
        footer b { color: #16417F; }
        footer a { text-decoration: none; font-weight: 700; color: #16417F; }
        .fab {
          position: fixed;
          right: max(14px, calc(50% - 226px));
          bottom: 16px;
          z-index: 9;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: #25D366;
          display: grid;
          place-items: center;
          box-shadow: 0 10px 26px rgba(0,0,0,.3);
          text-decoration: none;
          font-size: 30px;
        }
      `}</style>

      <div className="w">
        <header className="hero">
          <div className="av">NB</div>
          <h1>Nour Bio Site (Mini Site)</h1>
          <div className="bdg">✅ App do grupo @noursistemas</div>
          <p className="tg">Venda Bio Site (Mini Site) e fature todo mês, sem pagar por bio criada.</p>
        </header>

        <nav className="cta" aria-label="Contato">
          <a
            className="bt b1"
            href="https://wa.me/5511960467186?text=Ol%C3%A1%2C%20Jonathan!%20Quero%20ser%20parceiro%20e%20vender%20Bio%20Site."
            target="_blank"
            rel="noopener noreferrer"
          >
            💬 Falar com o Jonathan
          </a>
          <div className="row">
            <a className="bt b2" href="#exemplos">👀 Ver exemplos</a>
            <a className="bt b3" href="https://nourbiosite.com.br/app/" target="_blank" rel="noopener noreferrer">🚀 Testar grátis</a>
          </div>
          <a className="bt b2" href="https://instagram.com/nourbiosite" target="_blank" rel="noopener noreferrer">📸 Instagram @nourbiosite</a>
          <a className="bt b2" href="https://nourbiosite.com.br" target="_blank" rel="noopener noreferrer">🌐 Site</a>
        </nav>

        <section>
          <h2>Por que ser parceiro</h2>
          <p className="sub">Você vende, a plataforma entrega.</p>
          <div className="gr">
            <div className="cd">
              <i>💰</i>
              <div>
                <b>Renda todo mês</b>
                <span>Cada cliente com Recorrente (Painel do Cliente) paga uma mensalidade para você.</span>
              </div>
            </div>
            <div className="cd">
              <i>♾️</i>
              <div>
                <b>Bios sem limite</b>
                <span>Crie quantas bios quiser. Não há custo por bio criada.</span>
              </div>
            </div>
            <div className="cd">
              <i>🧰</i>
              <div>
                <b>Ferramentas prontas</b>
                <span>Busca de empresas no Google, artes de divulgação e script de vendas.</span>
              </div>
            </div>
            <div className="cd">
              <i>🏢</i>
              <div>
                <b>Plataforma do grupo Nour</b>
                <span>Sistema de uma empresa de tecnologia, com suporte e atualizações.</span>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2>Como funciona</h2>
          <p className="sub">Três passos, sem complicação.</p>
          <div className="st">
            <div>
              <b>Crie a conta grátis</b>
              <span>Teste sem cartão e sem compromisso.</span>
            </div>
            <div>
              <b>Monte a primeira bio</b>
              <span>Busque o negócio no Google e crie na hora, na frente do cliente.</span>
            </div>
            <div>
              <b>Cobre e receba</b>
              <span>Criação e entrega uma vez, mais a plaquinha NFC e a mensalidade do Recorrente (Painel do Cliente).</span>
            </div>
          </div>
        </section>

        <section id="exemplos">
          <h2>Veja como fica</h2>
          <p className="sub">Exemplos de bios de negócios de diferentes ramos. Deslize para ver mais.</p>
          <div className="exs">
            <div className="ex">
              <div className="exh" style={{ background: "linear-gradient(135deg,#0F766E,#C9A227)" }}>
                <span className="exe">💇</span>
                <b>Studio Bela</b>
              </div>
              <div className="exb">
                <i>💬 Chamar no WhatsApp</i>
                <i>📍 Como chegar</i>
                <i>⭐ Avaliar no Google</i>
              </div>
              <small>Salão de beleza</small>
            </div>
            <div className="ex">
              <div className="exh" style={{ background: "linear-gradient(135deg,#d97706,#b91c1c)" }}>
                <span className="exe">🍔</span>
                <b>Big Burger</b>
              </div>
              <div className="exb">
                <i>💬 Chamar no WhatsApp</i>
                <i>📍 Como chegar</i>
                <i>⭐ Avaliar no Google</i>
              </div>
              <small>Lanchonete e hamburgueria</small>
            </div>
            <div className="ex">
              <div className="exh" style={{ background: "linear-gradient(135deg,#15803d,#84cc16)" }}>
                <span className="exe">🐾</span>
                <b>Pet Amigo</b>
              </div>
              <div className="exb">
                <i>💬 Chamar no WhatsApp</i>
                <i>📍 Como chegar</i>
                <i>⭐ Avaliar no Google</i>
              </div>
              <small>Pet shop</small>
            </div>
            <div className="ex">
              <div className="exh" style={{ background: "linear-gradient(135deg,#0e7490,#38bdf8)" }}>
                <span className="exe">🩺</span>
                <b>Clínica Vida</b>
              </div>
              <div className="exb">
                <i>💬 Chamar no WhatsApp</i>
                <i>📍 Como chegar</i>
                <i>⭐ Avaliar no Google</i>
              </div>
              <small>Consultório e clínica</small>
            </div>
          </div>
        </section>

        <section id="preco">
          <h2>Quanto dá para ganhar</h2>
          <p className="sub">Exemplo com 10 clientes no Recorrente (Painel do Cliente), a R$ 59,90 por mês cada.</p>
          <div className="calc">
            <div><span>Você recebe</span><b>R$ 599,00</b></div>
            <div><span>Custo da plataforma</span><b>R$ 138,90</b><small>R$ 39,90 + 10 × R$ 9,90</small></div>
            <div className="liq"><span>Sobra por mês</span><b>R$ 460,10</b></div>
          </div>
          <p className="nt">Além disso, você cobra a criação e entrega de cada bio, de R$ 250,00 a R$ 499,90 (sugestão). Exemplo ilustrativo, não é garantia de ganho.</p>
        </section>

        <section id="duvidas">
          <h2>Perguntas frequentes</h2>
          <details>
            <summary>Preciso pagar por cada bio que criar?</summary>
            <p>Não. Com a mensalidade da plataforma você cria bios ilimitadas. Só há um custo por bio que tenha Recorrente (Painel do Cliente) ativo.</p>
          </details>
          <details>
            <summary>Posso testar antes?</summary>
            <p>Sim. O teste é grátis e não pede cartão.</p>
          </details>
          <details>
            <summary>Como o cliente usa a bio?</summary>
            <p>Pelo link no Instagram e no WhatsApp, ou encostando o celular na plaquinha NFC.</p>
          </details>
          <details>
            <summary>Posso cancelar?</summary>
            <p>Sim. Sem fidelidade.</p>
          </details>
        </section>

        <div className="fim">
          <h2>Comece hoje, de graça</h2>
          <p>Crie a conta, monte a primeira bio e veja como funciona.</p>
          <div className="cta" style={{ margin: 0 }}>
            <a
              className="bt b1"
              href="https://wa.me/5511960467186?text=Ol%C3%A1%2C%20Jonathan!%20Quero%20ser%20parceiro%20e%20vender%20Bio%20Site."
              target="_blank"
              rel="noopener noreferrer"
            >
              💬 Falar com o Jonathan
            </a>
            <a className="bt b2" href="https://nourbiosite.com.br/app/" target="_blank" rel="noopener noreferrer">🚀 Testar grátis</a>
          </div>
        </div>

        <footer>
          <b>Nour Bio Site (Mini Site)</b><br />
          App do grupo <a href="https://instagram.com/noursistemas" target="_blank" rel="noopener noreferrer">@noursistemas</a><br />
          Criado pela Nour Sistemas - Bio Site (Mini Site) 💻<br />
          <a href="https://noursistemas.com.br" target="_blank" rel="noopener noreferrer">noursistemas.com.br</a>
        </footer>
      </div>

      <a
        className="fab"
        href="https://wa.me/5511960467186?text=Ol%C3%A1%2C%20Jonathan!%20Quero%20ser%20parceiro%20e%20vender%20Bio%20Site."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chamar no WhatsApp"
      >
        💬
      </a>
    </div>
  );
}
