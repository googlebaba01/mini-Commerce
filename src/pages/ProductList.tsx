import { useState, useEffect, useMemo } from "react"
import { useQuery } from "@tanstack/react-query"
import { AlertCircle, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { ProductCard, ProductCardSkeleton } from "@/components/ProductCard"
import { SearchFilters, FilterOptions } from "@/components/SearchFilters"
import { api } from "@/lib/api"
import { Product } from "@/hooks/useCart"

export default function ProductList() {
  const [filters, setFilters] = useState<FilterOptions>({
    search: "",
    category: "",
    sortBy: "title"
  })

  // Fetch products
  const {
    data: products = [],
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ["products"],
    queryFn: api.getAllProducts,
    retry: 2
  })

  // Fetch categories
  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: api.getCategories,
    retry: 2
  })

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = [...products]

    // Filter by search
    if (filters.search) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        product.description.toLowerCase().includes(filters.search.toLowerCase())
      )
    }

    // Filter by category
    if (filters.category) {
      filtered = filtered.filter(product => product.category === filters.category)
    }

    // Sort products
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case "price-asc":
          return a.price - b.price
        case "price-desc":
          return b.price - a.price
        case "rating":
          return (b.rating?.rate || 0) - (a.rating?.rate || 0)
        case "title":
        default:
          return a.title.localeCompare(b.title)
      }
    })

    return filtered
  }, [products, filters])

  if (error) {
    return (
      <div className="container max-w-screen-xl mx-auto px-4 py-8">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error loading products</AlertTitle>
          <AlertDescription className="mt-2">
            {error instanceof Error ? error.message : "Failed to fetch products. Please try again."}
          </AlertDescription>
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            className="mt-4"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Try Again
          </Button>
        </Alert>
      </div>
    )
  }

  return (
    <div className="container max-w-screen-xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8 fade-in">
        <h1 className="text-3xl font-bold mb-2">
          Discover Amazing Products
        </h1>
        <p className="text-muted-foreground">
          Browse our curated collection of high-quality products
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8">
        <SearchFilters
          filters={filters}
          onFiltersChange={setFilters}
          categories={categories}
          isLoading={isLoading}
        />
      </div>

      {/* Results */}
      <div className="space-y-6">
        {/* Results count */}
        {!isLoading && (
          <div className="flex items-center justify-between fade-in">
            <p className="text-sm text-muted-foreground">
              {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
            </p>
          </div>
        )}

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {isLoading ? (
            // Loading skeletons
            Array.from({ length: 8 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))
          ) : filteredProducts.length > 0 ? (
            // Products
            filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className="slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProductCard product={product} />
              </div>
            ))
          ) : (
            // No results
            <div className="col-span-full text-center py-12 fade-in">
              <div className="space-y-3">
                <p className="text-lg font-medium">No products found</p>
                <p className="text-muted-foreground">
                  Try adjusting your search or filter criteria
                </p>
                <Button
                  variant="outline"
                  onClick={() => setFilters({ search: "", category: "", sortBy: "title" })}
                >
                  Clear Filters
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}