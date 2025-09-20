"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { PlusCircle, TrendingUp, DollarSign, Package, Calendar, Target } from "lucide-react"
import { SalesChart } from "@/components/sales-chart"
import { SalesTable } from "@/components/sales-table"

interface Sale {
  id: string
  productName: string
  costPrice: number
  salePrice: number
  date: string
  profit: number
  profitPercentage: number
}

export default function SalesTracker() {
  const [sales, setSales] = useState<Sale[]>([])
  const [targetProfitPercentage, setTargetProfitPercentage] = useState(40)
  const [formData, setFormData] = useState({
    productName: "",
    costPrice: "",
    salePrice: "",
    date: new Date().toISOString().split("T")[0],
  })

  // Load sales from localStorage on component mount
  useEffect(() => {
    const savedSales = localStorage.getItem("sales")
    if (savedSales) {
      setSales(JSON.parse(savedSales))
    }
    const savedTargetProfit = localStorage.getItem("targetProfitPercentage")
    if (savedTargetProfit) {
      setTargetProfitPercentage(Number.parseFloat(savedTargetProfit))
    }
  }, [])

  // Save sales to localStorage whenever sales change
  useEffect(() => {
    localStorage.setItem("sales", JSON.stringify(sales))
  }, [sales])

  useEffect(() => {
    localStorage.setItem("targetProfitPercentage", targetProfitPercentage.toString())
  }, [targetProfitPercentage])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const calculateSuggestedSalePrice = (costPrice: number) => {
    return costPrice * (1 + targetProfitPercentage / 100)
  }

  const useSuggestedPrice = () => {
    const costPrice = Number.parseFloat(formData.costPrice)
    if (!isNaN(costPrice) && costPrice > 0) {
      const suggestedPrice = calculateSuggestedSalePrice(costPrice)
      setFormData({
        ...formData,
        salePrice: suggestedPrice.toFixed(2),
      })
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const costPrice = Number.parseFloat(formData.costPrice)
    const salePrice = Number.parseFloat(formData.salePrice)

    if (!formData.productName || isNaN(costPrice) || isNaN(salePrice)) {
      alert("Please fill in all fields with valid numbers")
      return
    }

    const profit = salePrice - costPrice
    const profitPercentage = costPrice > 0 ? (profit / costPrice) * 100 : 0

    const newSale: Sale = {
      id: Date.now().toString(),
      productName: formData.productName,
      costPrice,
      salePrice,
      date: formData.date,
      profit,
      profitPercentage,
    }

    setSales([newSale, ...sales])
    setFormData({
      productName: "",
      costPrice: "",
      salePrice: "",
      date: new Date().toISOString().split("T")[0],
    })
  }

  const deleteSale = (id: string) => {
    setSales(sales.filter((sale) => sale.id !== id))
  }

  const totalProfit = sales.reduce((sum, sale) => sum + sale.profit, 0)
  const totalRevenue = sales.reduce((sum, sale) => sum + sale.salePrice, 0)
  const totalCost = sales.reduce((sum, sale) => sum + sale.costPrice, 0)
  const averageProfitMargin =
    sales.length > 0 ? sales.reduce((sum, sale) => sum + sale.profitPercentage, 0) / sales.length : 0

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">SalesTracker</h1>
                <p className="text-sm text-muted-foreground">Monitor your daily sales and profits</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="text-xs flex items-center gap-1">
                <Target className="w-3 h-3" />
                Target: {targetProfitPercentage}%
              </Badge>
              <Badge variant="secondary" className="text-xs">
                {sales.length} Sales Recorded
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-0 shadow-sm bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Profit</CardTitle>
              <DollarSign className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">${totalProfit.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">From {sales.length} sales</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
              <TrendingUp className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">${totalRevenue.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">Gross sales amount</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Cost</CardTitle>
              <Package className="h-4 w-4 text-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-warning">${totalCost.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">Cost of goods sold</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Avg. Margin</CardTitle>
              <Calendar className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">{averageProfitMargin.toFixed(1)}%</div>
              <p className="text-xs text-muted-foreground">Average profit margin</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add New Sale Form */}
          <Card className="border-0 shadow-sm bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-primary" />
                Record New Sale
              </CardTitle>
              <CardDescription>Enter product details to track your daily sales</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-6 p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <Label htmlFor="targetProfit" className="text-sm font-medium flex items-center gap-2">
                    <Target className="w-4 h-4" />
                    Target Profit Margin
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <Input
                    id="targetProfit"
                    type="number"
                    step="0.1"
                    value={targetProfitPercentage}
                    onChange={(e) => setTargetProfitPercentage(Number.parseFloat(e.target.value) || 0)}
                    className="w-20"
                  />
                  <span className="text-sm text-muted-foreground">%</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="productName">Product Name</Label>
                  <Input
                    id="productName"
                    name="productName"
                    value={formData.productName}
                    onChange={handleInputChange}
                    placeholder="Enter product name"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="costPrice">Cost Price ($)</Label>
                    <Input
                      id="costPrice"
                      name="costPrice"
                      type="number"
                      step="0.01"
                      value={formData.costPrice}
                      onChange={handleInputChange}
                      placeholder="0.00"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="salePrice">Sale Price ($)</Label>
                    <div className="flex gap-2">
                      <Input
                        id="salePrice"
                        name="salePrice"
                        type="number"
                        step="0.01"
                        value={formData.salePrice}
                        onChange={handleInputChange}
                        placeholder="0.00"
                        required
                      />
                      {formData.costPrice && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={useSuggestedPrice}
                          className="px-2 text-xs bg-transparent"
                        >
                          Use {targetProfitPercentage}%
                        </Button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="date">Sale Date</Label>
                  <Input
                    id="date"
                    name="date"
                    type="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                {formData.costPrice && formData.salePrice && (
                  <div className="p-4 bg-muted/50 rounded-lg space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Profit:</span>
                      <span
                        className={`font-medium ${
                          (Number.parseFloat(formData.salePrice) - Number.parseFloat(formData.costPrice)) >= 0
                            ? "text-success"
                            : "text-destructive"
                        }`}
                      >
                        ${(Number.parseFloat(formData.salePrice) - Number.parseFloat(formData.costPrice)).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Actual Margin:</span>
                      <span
                        className={`font-medium ${
                          (
                            ((Number.parseFloat(formData.salePrice) - Number.parseFloat(formData.costPrice)) /
                              Number.parseFloat(formData.costPrice)) *
                              100
                          ) >= 0
                            ? "text-success"
                            : "text-destructive"
                        }`}
                      >
                        {Number.parseFloat(formData.costPrice) > 0
                          ? (
                              ((Number.parseFloat(formData.salePrice) - Number.parseFloat(formData.costPrice)) /
                                Number.parseFloat(formData.costPrice)) *
                              100
                            ).toFixed(1)
                          : "0.0"}
                        %
                      </span>
                    </div>
                    {formData.costPrice && (
                      <div className="flex justify-between text-sm border-t pt-2">
                        <span className="text-muted-foreground">Target Price ({targetProfitPercentage}%):</span>
                        <span className="font-medium text-primary">
                          ${calculateSuggestedSalePrice(Number.parseFloat(formData.costPrice)).toFixed(2)}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                <Button type="submit" className="w-full">
                  <PlusCircle className="w-4 h-4 mr-2" />
                  Add Sale
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Sales Chart */}
          <div className="lg:col-span-2">
            <SalesChart sales={sales} />
          </div>
        </div>

        {/* Sales Table */}
        <SalesTable sales={sales} onDeleteSale={deleteSale} />
      </div>
    </div>
  )
}
