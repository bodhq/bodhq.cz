import { PageSchema } from "@/components/PageSchema";
import { ResetTheme } from "@/components/SiteControls";
import { pageMetadata } from "@/content/metadata";
import { links } from "@/content/site";

export const metadata = pageMetadata("/soukromi");

const contact = "e.japrrr@gmail.com";

export default function Privacy() {
  return (
    <main id="content" className="shell info-page">
      <PageSchema path="/soukromi" />
      <header className="section-intro">
        <div className="section-heading">
          <p className="eyebrow">Maturitní projekt SPŠE Plzeň</p>
          <h1>Soukromí<br />a kontakt<span className="period">.</span></h1>
        </div>
        <div className="section-summary">
          <p>
            Web bodhq.cz provozuji já, Eliáš Jan Procházka. Jsem správcem osobních
            údajů návštěvníků tohoto webu. S dotazem i žádostí o uplatnění práv
            mi napište na <a href={`mailto:${contact}`}>{contact}</a>.
          </p>
        </div>
      </header>
      <section>
        <h2>O projektu</h2>
        <div>
          <p>
            Autory maturitního projektu bod jsou Eliáš Jan Procházka a Filip Nagy.
            Web slouží k nekomerční prezentaci rozpracovaného projektu.
            Prohlídka webu nevyžaduje účet
            a nezpřístupňuje záznamy žáků. S dotazy k údajům v konkrétní školní
            instalaci se obraťte přímo na svou školu.
          </p>
          <p>
            Do zpráv ani na veřejné kanály neposílejte údaje žáků, hesla, soubory
            ze školních systémů nebo snímky obrazovky se jmény. Bezpečnostní
            chybu aplikace ohlaste <a href={`${links.github}/security/advisories/new`}>soukromě na GitHubu</a>.
          </p>
        </div>
      </section>
      <section>
        <h2>Při návštěvě</h2>
        <div>
          <p>
            Aby se stránka načetla, prohlížeč předává hostingu Vercel IP adresu,
            adresu požadované stránky a technické údaje o prohlížeči a zařízení.
            Vercel může z IP adresy odvodit přibližnou polohu. Bez předání
            technických údajů nelze web zobrazit.
          </p>
          <p>
            Mým oprávněným zájmem je doručit stránku, řešit chyby a chránit web
            před zneužitím. Právním základem je čl. 6 odst. 1 písm. f) GDPR.
            Údaje potřebuji k doručení stránky po dobu vyřízení požadavku,
            při chybě nebo incidentu do jeho vyřešení. Vercel vytváří i vlastní
            provozní a bezpečnostní záznamy. Web nepoužívám k reklamě ani profilování.
          </p>
        </div>
      </section>
      <section>
        <h2>Vzhled a cookies</h2>
        <div>
          <p>
            Web ve výchozím stavu přebírá vzhled zařízení. Když vzhled přepnete,
            prohlížeč si vaši volbu zapamatuje v místním úložišti pod klíčem{" "}
            <code>bod-theme</code>. Volba zůstane v tomto prohlížeči, dokud ji
            nezměníte nebo nesmažete data webu. Na server ji neposíláme.
            Uloženou volbu můžete smazat i tady.
          </p>
          <ResetTheme />
          <p>
            Na webu nenasazujeme analytické ani reklamní cookies. Odkazy na
            Discord, sociální sítě a GitHub otevírají jiné služby s vlastními
            pravidly ochrany soukromí.
          </p>
        </div>
      </section>
      <section>
        <h2>Když mi napíšete</h2>
        <div>
          <p>
            Kontakt je dobrovolný. K odpovědi použiji vaši e-mailovou adresu,
            případné jméno a obsah zprávy. Poštu zajišťuje Google prostřednictvím
            služby Gmail. Mým oprávněným zájmem je vyřízení dotazu podle čl. 6
            odst. 1 písm. f) GDPR. Běžnou korespondenci včetně příloh smažu ze
            schránky nejpozději do 90 dnů po vyřízení dotazu.
          </p>
          <p>
            U žádostí o výkon práv podle GDPR je právním základem splnění právní
            povinnosti podle čl. 6 odst. 1 písm. c) GDPR. Nezbytné údaje uchovám
            po dobu potřebnou k vyřízení žádosti a doložení jejího splnění.
          </p>
        </div>
      </section>
      <section>
        <h2>Kde se údaje zpracovávají</h2>
        <div>
          <p>
            Vercel a Google mohou zpracovávat údaje i mimo Evropský hospodářský
            prostor, včetně USA. Pro předání do USA uvádějí u příslušných služeb
            například rámec EU–USA pro ochranu osobních údajů. Podrobnosti o
            předávání, zárukách a vlastních dobách uchování najdete v zásadách
            společností <a href="https://vercel.com/legal/privacy-notice">Vercel</a> a{" "}
            <a href="https://policies.google.com/privacy?hl=cs">Google</a> a v přehledu{" "}
            <a href="https://policies.google.com/privacy/frameworks?hl=cs">pravidel přenosu dat Googlu</a>.
            O informace o konkrétních zárukách mi můžete napsat.
          </p>
        </div>
      </section>
      <section>
        <h2>Vaše práva</h2>
        <div>
          <p>
            Můžete žádat o přístup k údajům a jejich opravu, za podmínek GDPR
            také o výmaz nebo omezení zpracování. Žádosti běžně vyřizuji zdarma. Odpověď
            dostanete bez zbytečného odkladu, nejpozději do jednoho měsíce od
            přijetí žádosti. Pokud bude kvůli složitosti nebo počtu žádostí
            potřeba lhůtu prodloužit, do měsíce vám sdělím důvod. Prodloužení
            může činit nejvýše další dva měsíce. O návštěvnících nerozhoduji
            automatizovaně.
          </p>
          <p>
            <strong>Proti zpracování na základě oprávněného zájmu můžete vznést námitku.</strong>{" "}
            Napište na <a href={`mailto:${contact}`}>{contact}</a>.
            Stížnost můžete podat u <a href="https://uoou.gov.cz/">Úřadu pro ochranu osobních údajů</a>.
          </p>
        </div>
      </section>
      <section>
        <h2>Licence</h2>
        <div>
          <p>
            Zdrojový kód aplikace je dostupný pod <a href="/licenses/bod.txt">licencí MIT</a>.
            Při šíření kopií nebo podstatných částí zachovejte oznámení o autorských
            právech a text licence.
          </p>
          <p>
            Samostatně najdete <a href="/licenses/site.txt">licenci webu a oznámení
            ke knihovnám</a>. Písmo Plus Jakarta Sans používáme podle{" "}
            <a href="/licenses/OFL.txt">SIL Open Font License 1.1</a>.
          </p>
        </div>
      </section>
    </main>
  );
}
