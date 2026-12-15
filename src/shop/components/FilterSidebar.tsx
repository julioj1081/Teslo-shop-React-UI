import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useSearchParams } from "react-router";

export const FilterSidebar = () => {
  
  const [searchParams, setSearchParams] = useSearchParams();

  const currentSizes = searchParams.get('sizes')?.split('&') || [];// xs&l&xl
  const handleSizeChanged = (size:string) => {
    const newSizes = currentSizes.includes(size) ? currentSizes.filter(x => x !== size) : [...currentSizes, size];

    searchParams.set('page', '1');
    searchParams.set('sizes', newSizes.join('&'))
    setSearchParams(searchParams);
  }

  const currentPrice = searchParams.get('price') || 'any';
  const handleRangeChanged = (price: string) => {
    console.log({price});
    searchParams.set('page', '1');
    searchParams.set('price', price);
    setSearchParams(searchParams);
  }

  const sizes = [
    { id: "xs", label: "XS" },
    { id: "s", label: "S" },
    { id: "m", label: "M" },
    { id: "l", label: "L" },
    { id: "xl", label: "XL" },
    { id: "xxl", label: "XXL" },
  ];

  const rangePrecio = [
    {
        id: "priceAny", label: "Cualquier precio", value : "any", htmlFor: "priceAny"
    },
    {
         id: "price1", label: "$0 - $50", value:"0-50", htmlFor: "price1"
    },
    {
         id: "price2", label: "$50 - $100", value:"50-100", htmlFor: "price2"
    },
    {
         id: "price3", label: "$100 - $200", value: "100-200", htmlFor: "price3"
    },
    {
         id: "price4", label: "$200+", value: "200+", htmlFor: "price4"
    }
  ]

  return (
    <div className="w-64 space-y-6 p-4">
      <div>
        <h3 className="font-semibold text-lg mb-4">Filtros</h3>
      </div>

      {/* Sizes */}
      <div className="space-y-4">
        <h4 className="font-medium">Tallas</h4>
        <div className="grid grid-cols-3 gap-2">
          {sizes.map((size) => (
            <Button
              key={size.id}
              variant={currentSizes.includes(size.id) ? 
                'default' : 'outline'
              }
              size="sm"
              className="h-8"
              onClick={() => handleSizeChanged(size.id)}
            >
              {size.label}
            </Button>
          ))}
        </div>
      </div>

      <Separator />

      {/* Price Range */}
      <div className="space-y-4">
        <h4 className="font-medium">Precio</h4>
        <RadioGroup defaultValue={currentPrice} className="space-y-3" onValueChange={(v) => handleRangeChanged(String(v))}>
          {
            rangePrecio.map((product) => (
                <div className="flex items-center space-x-2" key={product.id}>
                    <RadioGroupItem value={product.value} id={product.id} />
                    <Label  htmlFor={product.htmlFor} className="text-sm cursor-pointer">{product.label}</Label>
                </div>
            ))
          }
        </RadioGroup>
      </div>
    </div>
  );
};
