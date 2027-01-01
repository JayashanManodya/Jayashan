import { asset, toolStrip } from '../../data/content';

/** The tool logos, moving slowly to the left. The list is there twice so the loop has no visible end. */
export function ToolStrip() {
  return (
    <div className="framed tool-strip">
      <div className="tool-strip-window">
        <div className="tool-strip-track">
          {[false, true].map((isCopy) => (
            <ul key={String(isCopy)} aria-hidden={isCopy || undefined}>
              {toolStrip.map((tool) => (
                <li key={tool.name}>
                  <img src={asset(tool.logo)} alt="" />
                  {tool.name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
