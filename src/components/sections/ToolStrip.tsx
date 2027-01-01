import { asset, toolStrip } from '../../data/content';

export function ToolStrip() {
  return (
    <div className="framed bar tool-strip">
      {toolStrip.map((tool) => (
        <span key={tool.name}>
          <img src={asset(tool.logo)} alt="" />
          {tool.name}
        </span>
      ))}
    </div>
  );
}
