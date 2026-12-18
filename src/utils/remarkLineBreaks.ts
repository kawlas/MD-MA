interface MdastNode {
  type: string;
  value?: string;
  children?: MdastNode[];
}

/**
 * Render single newlines inside paragraphs as <br>, so the preview mirrors
 * the line breaks typed in the editor instead of collapsing them into spaces.
 * Code blocks and HTML are left untouched.
 */
export function remarkLineBreaks() {
  return (tree: MdastNode): void => {
    const walk = (node: MdastNode): void => {
      if (node.type === "code" || node.type === "html" || node.type === "text") return;

      if (node.type === "paragraph" && node.children) {
        const next: MdastNode[] = [];
        for (const child of node.children) {
          if (child.type === "text" && child.value?.includes("\n")) {
            const parts = child.value.split("\n");
            parts.forEach((part, index) => {
              if (index > 0) next.push({ type: "break" });
              if (part) next.push({ type: "text", value: part });
            });
          } else {
            next.push(child);
            if (child.type !== "link" && child.children) walk(child);
          }
        }
        node.children = next;
        return;
      }

      if (node.children) node.children.forEach(walk);
    };

    walk(tree);
  };
}
