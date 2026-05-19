"use client";

import { Loader2, FilePlus, FilePen, FileSearch, Trash2, FolderInput } from "lucide-react";
import { cn } from "@/lib/utils";

interface StrReplaceArgs {
  command: "view" | "create" | "str_replace" | "insert" | "undo_edit";
  path: string;
}

interface FileManagerArgs {
  command: "rename" | "delete";
  path: string;
  new_path?: string;
}

type ToolArgs = StrReplaceArgs | FileManagerArgs;

interface ToolInvocationBadgeProps {
  toolName: string;
  args: ToolArgs;
  state: "call" | "partial-call" | "result";
  result?: unknown;
}

function getLabel(toolName: string, args: ToolArgs): { icon: React.ReactNode; text: string } {
  const filename = (args.path ?? "").split("/").filter(Boolean).pop() ?? args.path;

  if (toolName === "str_replace_editor") {
    const { command } = args as StrReplaceArgs;
    switch (command) {
      case "create":
        return { icon: <FilePlus className="w-3 h-3" />, text: `Creating ${filename}` };
      case "str_replace":
      case "insert":
        return { icon: <FilePen className="w-3 h-3" />, text: `Editing ${filename}` };
      case "view":
        return { icon: <FileSearch className="w-3 h-3" />, text: `Reading ${filename}` };
      default:
        return { icon: <FilePen className="w-3 h-3" />, text: `Editing ${filename}` };
    }
  }

  if (toolName === "file_manager") {
    const { command, new_path } = args as FileManagerArgs;
    if (command === "delete") {
      return { icon: <Trash2 className="w-3 h-3" />, text: `Deleting ${filename}` };
    }
    const newFilename = new_path?.split("/").filter(Boolean).pop() ?? new_path ?? filename;
    return { icon: <FolderInput className="w-3 h-3" />, text: `Renaming ${filename} → ${newFilename}` };
  }

  return { icon: <FilePen className="w-3 h-3" />, text: toolName };
}

export function ToolInvocationBadge({ toolName, args, state, result }: ToolInvocationBadgeProps) {
  const done = state === "result" && result != null;
  const { icon, text } = getLabel(toolName, args);

  return (
    <div className="inline-flex items-center gap-2 mt-2 px-3 py-1.5 bg-neutral-50 rounded-lg text-xs border border-neutral-200">
      {done ? (
        <div className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
      ) : (
        <Loader2 className={cn("w-3 h-3 flex-shrink-0 text-blue-600", state !== "result" && "animate-spin")} />
      )}
      <span className="text-neutral-600 flex items-center gap-1.5">
        {icon}
        {text}
      </span>
    </div>
  );
}
