"use client"

import * as React from "react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs"
import { LinkGenerator } from "@/components/features/LinkGenerator"
import { NumberExtractor } from "@/components/features/NumberExtractor"
import { LinkEditor } from "@/components/features/LinkEditor"
import { MessageSquare, FileDigit, Link as LinkIcon, Github } from "lucide-react"

export default function Home() {
  const [activeTab, setActiveTab] = React.useState("generator")

  return (
    <main className="min-h-screen py-10 px-4 md:px-8 max-w-7xl mx-auto flex flex-col items-center">

      {/* Header */}
      <header className="mb-10 text-center space-y-4">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-200 to-white drop-shadow-sm">
          WA Link Master
        </h1>
        <p className="text-white/70 max-w-lg mx-auto text-lg">
          The all-in-one utility for WhatsApp marketing. Generate bulk links, extract numbers, and edit URLs instantly.
        </p>
      </header>

      {/* Main Glass Interface */}
      <div className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-700">

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full flex flex-col">

          {/* Navigation Bar */}
          <div className="border-b border-white/10 bg-black/20 p-4 sticky top-0 z-10 backdrop-blur-md">
            <div className="flex justify-center">
              <TabsList className="bg-black/40 border border-white/10 h-12 p-1 gap-1">
                <TabsTrigger value="generator" className="px-6 h-full text-base data-[state=active]:bg-emerald-600 data-[state=active]:text-white transition-all duration-300">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Generator
                </TabsTrigger>
                <TabsTrigger value="extractor" className="px-6 h-full text-base data-[state=active]:bg-blue-600 data-[state=active]:text-white transition-all duration-300">
                  <FileDigit className="mr-2 h-4 w-4" />
                  Extractor
                </TabsTrigger>
                <TabsTrigger value="editor" className="px-6 h-full text-base data-[state=active]:bg-purple-600 data-[state=active]:text-white transition-all duration-300">
                  <LinkIcon className="mr-2 h-4 w-4" />
                  Editor
                </TabsTrigger>
              </TabsList>
            </div>
          </div>

          {/* Content Area */}
          <div className="p-6 md:p-8 min-h-[500px]">
            <TabsContent value="generator">
              <LinkGenerator />
            </TabsContent>

            <TabsContent value="extractor">
              <NumberExtractor />
            </TabsContent>

            <TabsContent value="editor">
              <LinkEditor />
            </TabsContent>
          </div>

        </Tabs>
      </div>

      {/* Footer */}
      <footer className="mt-12 text-center text-white/40 text-sm flex items-center gap-2">
        <span>Built with Next.js 14 & Tailwind</span>
      </footer>
    </main>
  )
}
