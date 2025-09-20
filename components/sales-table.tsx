"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Trash2, Package, Calendar } from "lucide-react"

interface Sale {
  id: string
  productName: string
  costPrice: number
  salePrice: number
  date: string
  profit: number
  profitPercentage: number
}

interface SalesTableProps {
  sales: Sale[]
  onDeleteSale: (id: string) => void
}

export function SalesTable({ sales, onDeleteSale }: SalesTableProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const getProfitBadgeVariant = (profit: number) => {
    if (profit > 0) return "default"
    if (profit < 0) return "destructive"
    return "secondary"
  }

  const getProfitColor = (profit: number) => {
    if (profit > 0) return "text-success"
    if (profit < 0) return "text-destructive"
    return "text-muted-foreground"
  }

  if (sales.length === 0) {
    return (
      <Card className="border-0 shadow-sm bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="w-5 h-5 text-primary" />
            Sales History
          </CardTitle>
          <CardDescription>All your recorded sales will appear here</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[200px] flex items-center justify-center text-muted-foreground">
            <div className="text-center">
              <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No sales recorded yet</p>
              <p className="text-sm">Start by adding your first sale above</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-0 shadow-sm bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="w-5 h-5 text-primary" />
          Sales History
        </CardTitle>
        <CardDescription>Complete record of all your sales transactions</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-semibold">Product</TableHead>
                <TableHead className="font-semibold">Date</TableHead>
                <TableHead className="font-semibold text-right">Cost</TableHead>
                <TableHead className="font-semibold text-right">Sale Price</TableHead>
                <TableHead className="font-semibold text-right">Profit</TableHead>
                <TableHead className="font-semibold text-right">Margin</TableHead>
                <TableHead className="font-semibold text-center">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sales.map((sale) => (
                <TableRow key={sale.id} className="hover:bg-muted/30 transition-colors">
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      {sale.productName}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      {formatDate(sale.date)}
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-mono">
                    <span className="text-warning">${sale.costPrice.toFixed(2)}</span>
                  </TableCell>
                  <TableCell className="text-right font-mono">
                    <span className="text-primary">${sale.salePrice.toFixed(2)}</span>
                  </TableCell>
                  <TableCell className="text-right font-mono">
                    <span className={getProfitColor(sale.profit)}>${sale.profit.toFixed(2)}</span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant={getProfitBadgeVariant(sale.profit)} className="font-mono text-xs">
                      {sale.profitPercentage.toFixed(1)}%
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDeleteSale(sale.id)}
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
