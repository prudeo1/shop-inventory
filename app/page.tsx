"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import ItemTable from "@/components/item-table"
import ItemModal from "@/components/item-modal"
import { Plus, Package, TrendingUp, AlertCircle } from "lucide-react"
import useSWR from "swr"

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

const fetcher = async (url: string) => {
  const res = await fetch(url)
  if (!res.ok) throw new Error("Failed to fetch")
  return res.json()
}

export default function Dashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState<Item | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterCategory, setFilterCategory] = useState("all")

  const { data: items = [], isLoading, mutate } = useSWR<Item[]>("/api/items", fetcher, { revalidateOnFocus: false })

  // Filter items based on search and category
  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = filterCategory === "all" || item.category === filterCategory
    return matchesSearch && matchesCategory
  })

  const categories = ["all", ...new Set(items.map((item) => item.category))]

  const stats = {
    totalItems: items.length,
    lowStock: items.filter((item) => item.quantity < 5).length,
    totalValue: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
  }

  const handleAddItem = () => {
    setSelectedItem(null)
    setIsModalOpen(true)
  }

  const handleEditItem = (item: Item) => {
    setSelectedItem(item)
    setIsModalOpen(true)
  }

  const handleDeleteItem = async (itemId: string) => {
    if (confirm("Are you sure you want to delete this item?")) {
      try {
        const response = await fetch(`/api/items/${itemId}`, {
          method: "DELETE",
        })
        if (response.ok) {
          mutate()
        }
      } catch (error) {
        console.error("Error deleting item:", error)
      }
    }
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
    setSelectedItem(null)
  }

  const handleSaveItem = () => {
    mutate()
    handleModalClose()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h1 className="text-3xl font-bold tracking-tight text-foreground">Retail Inventory</h1>
              <p className="text-sm text-muted-foreground">Manage your shop inventory with precision</p>
            </div>
            <Button
              onClick={handleAddItem}
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Item
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Items</CardTitle>
              <Package className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stats.totalItems}</div>
              <p className="text-xs text-muted-foreground mt-1">Products in inventory</p>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Low Stock Items</CardTitle>
              <AlertCircle className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stats.lowStock}</div>
              <p className="text-xs text-muted-foreground mt-1">Items below 5 units</p>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Inventory Value</CardTitle>
              <TrendingUp className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">${stats.totalValue.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground mt-1">Total value in stock</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <Input
            placeholder="Search by name or SKU..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 bg-card/50 border-border/50"
          />
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-4 py-2 bg-card/50 border border-border/50 rounded-md text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "all" ? "All Categories" : cat}
              </option>
            ))}
          </select>
        </div>

        {/* Items Table */}
        <Card className="border-border/50 bg-card/50 backdrop-blur overflow-hidden">
          <ItemTable items={filteredItems} isLoading={isLoading} onEdit={handleEditItem} onDelete={handleDeleteItem} />
        </Card>
      </main>

      {/* Item Modal */}
      <ItemModal isOpen={isModalOpen} onClose={handleModalClose} item={selectedItem} onSave={handleSaveItem} />
    </div>
  )
}
