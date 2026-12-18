import { memo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { mdComponents, remarkCallouts } from "./PreviewComponents";
import { remarkLineBreaks } from "@/utils/remarkLineBreaks";

/** Rendered markdown used only for print/PDF. Kept out of the screen layout. */
const PrintPreview = memo(function PrintPreview({ markdown }: { markdown: string }) {
  return (
    <div className="md-preview">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkLineBreaks, remarkCallouts]}
        rehypePlugins={[rehypeHighlight]}
        components={mdComponents}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
});

export default PrintPreview;
