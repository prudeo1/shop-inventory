"use client"

import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { Edit2, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface Item {
  id: string
  name: string
  description: string
  price: number
  sku: string
  quantity: number
  category: string
  image_url: string
  created_at: string
}

interface ItemTableProps {
  items: Item[]
  isLoading: boolean
  onEdit: (item: Item) => void
  onDelete: (itemId: string) => void
}

export default function ItemTable({ items, isLoading, onEdit, onDelete }: ItemTableProps) {
  if (isLoading) {
    return (
      <div className="space-y-3 p-6">
        {[...Array(5)].map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-6">
        <div className="text-center">
          <p className="text-muted-foreground mb-2">No items found</p>
          <p className="text-sm text-muted-foreground">Add your first item to get started</p>
        </div>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border/50">
            <th className="text-left py-4 px-6 font-semibold text-sm text-muted-foreground">Name</th>
            <th className="text-left py-4 px-6 font-semibold text-sm text-muted-foreground">SKU</th>
            <th className="text-left py-4 px-6 font-semibold text-sm text-muted-foreground">Category</th>
            <th className="text-right py-4 px-6 font-semibold text-sm text-muted-foreground">Price</th>
            <th className="text-right py-4 px-6 font-semibold text-sm text-muted-foreground">Quantity</th>
            <th className="text-center py-4 px-6 font-semibold text-sm text-muted-foreground">Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="border-b border-border/30 hover:bg-secondary/30 transition-colors">
              <td className="py-4 px-6">
                <div>
                  <p className="font-medium text-foreground">{item.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
                </div>
              </td>
              <td className="py-4 px-6">
                <code className="bg-muted/50 px-2 py-1 rounded text-xs font-mono text-foreground">{item.sku}</code>
              </td>
              <td className="py-4 px-6">
                <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
                  {item.category}
                </span>
              </td>
              <td className="py-4 px-6 text-right">
                <p className="font-semibold text-foreground">${item.price.toFixed(2)}</p>
              </td>
              <td className="py-4 px-6 text-right">
                <span className={cn("font-semibold", item.quantity < 5 ? "text-destructive" : "text-foreground")}>
                  {item.quantity}
                </span>
              </td>
              <td className="py-4 px-6">
                <div className="flex items-center justify-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onEdit(item)}
                    className="text-accent hover:bg-accent/10"
                  >
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(item.id)}
                    className="text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
