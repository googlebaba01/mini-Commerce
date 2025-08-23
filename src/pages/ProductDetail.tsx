import { useParams, useNavigate } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import { ArrowLeft, Star, ShoppingCart, AlertCircle, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { api } from "@/lib/api"
import { useCart } from "@/hooks/useCart"

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { addToCart } = useCart()

  const {
    data: product,
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ["product", id],
    queryFn: () => api.getProduct(Number(id)),
    enabled: !!id,
    retry: 2
  })

  const handleAddToCart = () => {
    if (product) {
      addToCart(product)
    }
  }

  if (isLoading) {
    return (
      <div className="container max-w-screen-xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="aspect-square skeleton rounded-lg" />
          <div className="space-y-4">
            <div className="skeleton h-8 w-3/4" />
            <div className="skeleton h-6 w-1/4" />
            <div className="skeleton h-4 w-1/3" />
            <div className="skeleton h-20 w-full" />
            <div className="skeleton h-12 w-40" />
          </div>
        </div>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="container max-w-screen-xl mx-auto px-4 py-8">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error loading product</AlertTitle>
          <AlertDescription className="mt-2">
            {error instanceof Error ? error.message : "Product not found. Please try again."}
          </AlertDescription>
          <div className="flex gap-2 mt-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => refetch()}
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Try Again
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/")}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Products
            </Button>
          </div>
        </Alert>
      </div>
    )
  }

  return (
    <div className="container max-w-screen-xl mx-auto px-4 py-8">
      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={() => navigate("/")}
        className="mb-6 fade-in"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Products
      </Button>

      {/* Product Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Product Image */}
        <div className="fade-in">
          <Card className="card-gradient border-0 overflow-hidden">
            <div className="aspect-square bg-white">
              <img
                src={product.image}
                alt={product.title}
                className="h-full w-full object-contain p-8"
              />
            </div>
          </Card>
        </div>

        {/* Product Info */}
        <div className="space-y-6 slide-up">
          {/* Category & Title */}
          <div className="space-y-3">
            <Badge variant="secondary" className="capitalize">
              {product.category}
            </Badge>
            
            <h1 className="text-3xl font-bold leading-tight">
              {product.title}
            </h1>
          </div>

          {/* Rating */}
          {product.rating && (
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(product.rating!.rate)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-muted-foreground"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium">
                {product.rating.rate}
              </span>
              <span className="text-sm text-muted-foreground">
                ({product.rating.count} reviews)
              </span>
            </div>
          )}

          {/* Price */}
          <div className="space-y-2">
            <span className="text-3xl font-bold text-primary">
              ${product.price.toFixed(2)}
            </span>
          </div>

          <Separator />

          {/* Description */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Description</h3>
            <p className="text-muted-foreground leading-relaxed">
              {product.description}
            </p>
          </div>

          <Separator />

          {/* Add to Cart */}
          <div className="space-y-4">
            <Button
              onClick={handleAddToCart}
              size="lg"
              className="w-full sm:w-auto btn-primary-gradient"
            >
              <ShoppingCart className="h-5 w-5 mr-2" />
              Add to Cart - ${product.price.toFixed(2)}
            </Button>
            
            <p className="text-sm text-muted-foreground">
              Free shipping on orders over $50. 30-day return policy.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}