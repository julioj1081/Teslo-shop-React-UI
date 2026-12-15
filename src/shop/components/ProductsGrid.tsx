import { FilterSidebar } from "./FilterSidebar"
import { Button } from "@/components/ui/button"
import { ProductCard } from "./ProductCard"
import { useEffect, useState } from "react"
import { useSearchParams } from "react-router"
import { Filter, Grid, List } from "lucide-react"
import type { Product } from "@/interfaces/product.interface"

interface props {
    products: Product[]
}

export const ProductsGrid = ({products}: props) => {

  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  
  // Calculate pagination
  const totalPages = Math.ceil(products.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProducts = products.slice(startIndex, endIndex);
  
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    searchParams.set('viewMode', `${viewMode.toString()}`);
    setSearchParams(searchParams);
  }, [viewMode]);

  return (
    <>

        <div className="flex items-center justify-between mb-8 p-14">
            <div className="flex items-center space-x-4">
              <h2 className="text-3xl font-light">Productos</h2>
              <span className="text-muted-foreground">({products.length} productos)</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden"
              >
                <Filter className="h-4 w-4 mr-2" />
                Filtros
              </Button>
              
              <div className="hidden md:flex border rounded-md">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="rounded-r-none"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="rounded-l-none"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
        </div>

        <div className="flex gap-10 p-14">
                <div className="hidden lg:block">
                    <FilterSidebar />
                </div>

                {/* Mobile Filters */}
                {showFilters && (
                <div className="fixed inset-0 z-50 bg-background p-4 lg:hidden">
                    <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold">Filtros</h3>
                    <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => setShowFilters(false)}
                    >
                        Cerrar
                    </Button>
                    </div>
                    <FilterSidebar />
                </div>
                )}
           
            <div className="flex-1">
                <div className={
                    viewMode === 'grid' 
                    ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" 
                    : "grid grid-cols-1 lg:grid-cols-2 sm:grid-cols-4 gap-6 space-y-4"
                }>
                    {products.map((product) => (
                        <ProductCard
                        key={product.id}
                        id={product.id}
                        name={product.title}
                        price={product.price}
                        image={product.images[0]}
                        category={product.gender}
                        sizes={product.sizes}
                        />
                    ))}
                </div>
            </div>
        </div>
    </>
  )
}