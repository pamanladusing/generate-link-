import * as React from "react"
import { cn, formatDisplayNumber, constructWaLink } from "@/lib/utils"
import { Button } from "./Button"
import { Send, Check, Edit2 } from "lucide-react"

interface ActionCardProps {
    number: string
    message: string
    isSent: boolean
    onSend: () => void
    onEdit: () => void
}

export function ActionCard({ number, message, isSent, onSend, onEdit }: ActionCardProps) {
    // The CTA button is an <a> tag actually, but we want to track the click.
    // So we wrap the onClick.

    const href = constructWaLink(number, message, "mobile"); // Default to mobile for "Send Pesan" usually

    const handleClick = (e: React.MouseEvent) => {
        onSend();
        // Allow default behavior (opening link)
    }

    return (
        <div className={cn(
            "group relative flex items-center justify-between p-4 rounded-lg border transition-all duration-200",
            isSent
                ? "bg-gray-100/50 border-gray-200 opacity-80" // Sent state: dimmer, gray
                : "bg-white/80 border-white/20 hover:shadow-md hover:bg-white" // Active state: glass/white
        )}>
            <div className="flex flex-col">
                <span className={cn("text-lg font-bold font-mono tracking-wide", isSent ? "text-gray-500" : "text-gray-900")}>
                    {formatDisplayNumber(number)}
                </span>
                <span className="text-xs text-gray-500 truncate max-w-[200px]">
                    {message.slice(0, 30)}{message.length > 30 ? "..." : ""}
                </span>
            </div>

            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={onEdit} title="Edit Message for this number">
                    <Edit2 className="h-4 w-4 text-gray-400 hover:text-blue-500" />
                </Button>

                <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleClick}
                    className={cn(
                        "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none h-10 px-4 py-2",
                        isSent
                            ? "bg-gray-200 text-gray-500 cursor-default"
                            : "bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-500/20"
                    )}
                >
                    {isSent ? (
                        <>
                            <Check className="mr-2 h-4 w-4" />
                            Sent
                        </>
                    ) : (
                        <>
                            <Send className="mr-2 h-4 w-4" />
                            Send Pesan
                        </>
                    )}
                </a>
            </div>
        </div>
    )
}
