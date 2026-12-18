import { forwardRef, memo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { mdComponents, remarkCallouts } from "./PreviewComponents";
import { remarkLineBreaks } from "@/utils/remarkLineBreaks";
import { useT } from "@/i18n";

interface PreviewProps {
  markdown: string;
  onScroll?: (e: React.UIEvent<HTMLDivElement>) => void;
  onEditRequest?: (selectionText?: string) => void;
}

const Preview = memo(
  forwardRef<HTMLDivElement, PreviewProps>(({ markdown, onScroll, onEditRequest }, ref) => {
    const _t = useT();

    return (
      <div
        ref={ref}
        className="preview-scroller custom-scrollbar"
        style={{
          padding: "24px 24px",
          overflowY: "auto",
          height: "100%",
          position: "relative",
          background: "var(--bg-preview, var(--bg-primary))",
        }}
        onScroll={onScroll}
        onDoubleClick={(event) => {
          const target = event.target as HTMLElement;
          if (target.closest("a, img, .code-copy-btn")) return;
          const selectionText =
            window.getSelection()?.toString() ||
            (target.closest("p, li, h1, h2, h3, h4, h5, h6, blockquote") as HTMLElement | null)?.textContent ||
            undefined;
          onEditRequest?.(selectionText || undefined);
        }}
      >
        <div className="md-preview">
          {markdown.trim().length === 0 && (
            <p style={{ color: "var(--text-muted)", textAlign: "center", marginTop: 40, fontSize: 15 }}>
              {_t("preview.empty")}
            </p>
          )}
          <ReactMarkdown
            remarkPlugins={[remarkGfm, remarkLineBreaks, remarkCallouts]}
            rehypePlugins={[rehypeHighlight]}
            components={mdComponents}
          >
            {markdown}
          </ReactMarkdown>
        </div>
      </div>
    );
  }),
);

Preview.displayName = "Preview";
export default Preview;
