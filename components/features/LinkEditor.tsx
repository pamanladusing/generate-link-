"use client"

import * as React from "react"
import { Input, Textarea } from "@/components/ui/Input"
import { Button } from "@/components/ui/Button"
import { parseLink, constructWaLink, type ParsedLink } from "@/lib/utils"
import { ExternalLink, RefreshCw, Smartphone, Monitor } from "lucide-react"
import { cn } from "@/lib/utils"

export function LinkEditor() {
    const [sourceLink, setSourceLink] = React.useState("")
    const [phone, setPhone] = React.useState("")
    const [text, setText] = React.useState("")
    const [mode, setMode] = React.useState<"mobile" | "web">("mobile")
    const [generatedLink, setGeneratedLink] = React.useState("")

    // Parse when source link changes (debounced or on blur? let's do on blur or manual button)
    // Reacting to sourceLink change might be annoying if typing.
    // Let's rely on a "Parse" button or just paste.

    const handleParse = () => {
        const parsed = parseLink(sourceLink)
        if (parsed) {
            setPhone(parsed.phone)
            setText(parsed.text)
            setMode(parsed.mode)
        }
    }

    // Auto-update generated link when fields change
    React.useEffect(() => {
        if (phone) {
            setGeneratedLink(constructWaLink(phone, text, mode))
        }
    }, [phone, text, mode])

    const handlePaste = async () => {
        try {
            const text = await navigator.clipboard.readText()
            setSourceLink(text)
            const parsed = parseLink(text)
            if (parsed) {
                setPhone(parsed.phone)
                setText(parsed.text)
                setMode(parsed.mode)
            }
        } catch (err) {
            console.error("Failed to read clipboard")
        }
    }

    return (
        <div className="space-y-8 max-w-2xl mx-auto animate-in fade-in zoom-in-95 duration-500">
            <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">
                    Paste Valid WhatsApp Link (wa.me or web.whatsapp.com)
                </label>
                <div className="flex gap-2">
                    <Input
                        value={sourceLink}
                        onChange={(e) => setSourceLink(e.target.value)}
                        placeholder="https://wa.me/628..."
                    />
                    <Button variant="secondary" onClick={handleParse}>
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Parse
                    </Button>
                </div>
            </div>

            <div className="p-6 rounded-xl border border-white/10 bg-white/5 space-y-6">
                <div className="flex items-center justify-center gap-4 bg-black/20 p-2 rounded-lg w-fit mx-auto">
                    <button
                        onClick={() => setMode("mobile")}
                        className={cn("flex items-center gap-2 px-4 py-2 rounded-md transition-all", mode === "mobile" ? "bg-white text-black shadow-sm" : "text-white/50 hover:text-white")}
                    >
                        <Smartphone className="h-4 w-4" />
                        Mobile (wa.me)
                    </button>
                    <button
                        onClick={() => setMode("web")}
                        className={cn("flex items-center gap-2 px-4 py-2 rounded-md transition-all", mode === "web" ? "bg-white text-black shadow-sm" : "text-white/50 hover:text-white")}
                    >
                        <Monitor className="h-4 w-4" />
                        Desktop (web.whatsapp)
                    </button>
                </div>

                <div className="grid gap-4">
                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-wider text-white/50">Phone Number</label>
                        <Input
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="62812..."
                            className="font-mono"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-wider text-white/50">Message Content</label>
                        <Textarea
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            placeholder="Your message..."
                        />
                    </div>
                </div>
            </div>

            {generatedLink && (
                <div className="space-y-2 pt-4 border-t border-white/10">
                    <label className="text-sm font-medium text-white/80">
                        Result
                    </label>
                    <div className="flex gap-2">
                        <Input readOnly value={generatedLink} className="bg-black/30 font-mono text-emerald-400" />
                        <Button className="shrink-0" asChild>
                            <a href={generatedLink} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="mr-2 h-4 w-4" />
                                Test
                            </a>
                        </Button>
                    </div>
                </div>
            )}
        </div>
    )
}
