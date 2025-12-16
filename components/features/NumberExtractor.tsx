"use client"

import * as React from "react"
import { Textarea } from "@/components/ui/Input"
import { Button } from "@/components/ui/Button"
import { extractNumbers } from "@/lib/utils"
import { Copy, CheckCheck } from "lucide-react"

export function NumberExtractor() {
    const [input, setInput] = React.useState("")
    const [extracted, setExtracted] = React.useState<string[]>([])
    const [copied, setCopied] = React.useState(false)

    React.useEffect(() => {
        const nums = extractNumbers(input)
        setExtracted(nums)
    }, [input])

    const handleCopy = () => {
        navigator.clipboard.writeText(extracted.join("\n"))
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div className="grid md:grid-cols-2 gap-6 animate-in fade-in duration-500">
            <div className="space-y-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-white/80">
                        Paste Source Text
                    </label>
                    <p className="text-xs text-white/50">
                        Supports mixed text, WhatsApp links, or messy lists.
                    </p>
                    <Textarea
                        placeholder="Contact us at https://wa.me/62812345 or +62 811 999 888..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        className="h-[300px] font-mono text-xs"
                    />
                </div>
            </div>

            <div className="space-y-4">
                <div className="flex items-center justify-between h-[52px]"> {/* Height matching label+p roughly */}
                    <label className="text-sm font-medium text-white/80">
                        Extracted Numbers ({extracted.length})
                    </label>
                    {extracted.length > 0 && (
                        <Button
                            size="sm"
                            onClick={handleCopy}
                            className={copied ? "bg-green-500 hover:bg-green-600" : "bg-blue-600 hover:bg-blue-700"}
                        >
                            {copied ? <CheckCheck className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
                            {copied ? "Copied!" : "Copy List"}
                        </Button>
                    )}
                </div>

                <div className="h-[300px] rounded-md border border-white/20 bg-black/20 p-4 overflow-y-auto font-mono text-sm text-white custom-scrollbar">
                    {extracted.length > 0 ? (
                        extracted.join("\n")
                    ) : (
                        <span className="text-white/30 italic">Results will appear here...</span>
                    )}
                </div>
            </div>
        </div>
    )
}
