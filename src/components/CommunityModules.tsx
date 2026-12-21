import catalog from "@/content/catalog.json";
import { communityIndex, moduleReleases } from "@/content/vendor/community-index";

const index = communityIndex(catalog.community, Object.keys(catalog.modules));
const groups = moduleReleases(index);
const plans = catalog.planned.filter(({ id }) => !groups.has(id));
const names = new Map(Object.entries(catalog.modules).map(([id, item]) => [id, item.title]));
for (const [id, versions] of groups) names.set(id, versions[0].title);

export function CommunityModules() {
  return (
    <>
      <p>
        {groups.size
          ? `Přehled podle revize ${index.revision} registru. Zařazení modulu neznamená schválení školou.`
          : "V registru zatím nejsou žádná veřejná vydání."}
      </p>
      {groups.size > 0 && (
        <dl>
          {[...groups].map(([id, versions]) => (
            <div id={id} key={id}>
              <dt>{names.get(id)} <small>Vydavatel {versions[0].publisher}</small></dt>
              {versions.map((item) => (
                <dd key={item.version}>
                  <details>
                    <summary>
                      Verze {item.version} pro jádro {item.core}
                      {item.status === "withdrawn" ? " (staženo z nabídky)" : " (v registru)"}
                      <span className="sr-only"> pro {item.title}</span>
                    </summary>
                    {item.status === "withdrawn" && <p>Tuto verzi už nepoužívejte.</p>}
                    <p>{item.web ? "S webovou částí" : "Bez webové části"}. Licence {item.license}.</p>
                    <p>{item.requires.length
                      ? `Vyžaduje ${item.requires.map(key => names.get(key) ?? key).join(", ")}.`
                      : "Nevyžaduje další agendy."}</p>
                    {Object.keys(item.permissions).length > 0 ? (
                      <>
                        <p>Oprávnění definovaná modulem</p>
                        <ul>
                          {Object.entries(item.permissions).map(([key, label]) => (
                            <li key={key}>{label} ({key})</li>
                          ))}
                        </ul>
                      </>
                    ) : <p>Modul nedefinuje vlastní oprávnění.</p>}
                  </details>
                </dd>
              ))}
            </div>
          ))}
        </dl>
      )}
      {plans.length > 0 && (
        <>
          <p>
            Následující integrace připravujeme. Přenos dat zatím není ověřený.
            Názvy označují zamýšlený zdroj nebo cíl dat. Nevyjadřují partnerství
            ani schválení ze strany uvedených organizací.
          </p>
          <dl>
            {plans.map(({ id, name, category, scope, limit }) => (
              <div id={id} key={id}>
                <dt>{name} <small>{category}</small></dt>
                <dd>{scope}</dd>
                <dd>
                  <details>
                    <summary>Co zbývá ověřit<span className="sr-only"> pro {name}</span></summary>
                    <p>{limit}</p>
                  </details>
                </dd>
              </div>
            ))}
          </dl>
        </>
      )}
    </>
  );
}
