"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

interface AccordionItemProps {
    value: string
    trigger: React.ReactNode
    children: React.ReactNode
    isOpen?: boolean
    onClick?: () => void
}

const AccordionItem = ({ value, trigger, children, isOpen, onClick }: AccordionItemProps) => {
    return (
        <div className="border-b">
            <button
                onClick={onClick}
                className="flex flex-1 w-full items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180"
                data-state={isOpen ? "open" : "closed"}
            >
                {trigger}
                <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
            </button>
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial="collapsed"
                        animate="open"
                        exit="collapsed"
                        variants={{
                            open: { opacity: 1, height: "auto" },
                            collapsed: { opacity: 0, height: 0 },
                        }}
                        transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                    >
                        <div className="pb-4 pt-0 text-sm text-muted-foreground">{children}</div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

export function Accordion({ children, className }: { children: React.ReactNode; className?: string }) {
    const [openItem, setOpenItem] = React.useState<string | null>(null)

    const handleItemClick = (value: string) => {
        setOpenItem(openItem === value ? null : value)
    }

    return (
        <div className={cn("w-full", className)}>
            {React.Children.map(children, (child) => {
                if (React.isValidElement(child)) {
                    const item = child as React.ReactElement<{ value: string }>;
                    return React.cloneElement(item, {
                        isOpen: item.props.value === openItem,
                        onClick: () => handleItemClick(item.props.value),
                    } as any)
                }
                return child
            })}
        </div>
    )
}

export { AccordionItem }
