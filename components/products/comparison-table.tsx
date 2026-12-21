import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { products } from "@/lib/data/products"
import { requirements, suitability } from "@/lib/data/selector"
import { cn } from "@/lib/utils"

const ratingLabels = ["Limited", "Fair", "Good", "Excellent"]

function Rating({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-1" aria-label={ratingLabels[value]} title={ratingLabels[value]}>
      {[1, 2, 3].map((dot) => (
        <span key={dot} className={cn("size-2.5 rounded-full", dot <= value ? "bg-brand-700" : "bg-brand-100")} />
      ))}
    </span>
  )
}

/** At-a-glance comparison of the six families across common requirements. */
export function ComparisonTable() {
  return (
    <div className="overflow-hidden rounded-2xl border border-brand-100 bg-white">
      <Table>
        <TableHeader>
          <TableRow className="bg-brand-50/70 hover:bg-brand-50/70">
            <TableHead className="min-w-48 py-4 pl-6 font-semibold text-brand-950">Requirement</TableHead>
            {products.map((product) => (
              <TableHead key={product.slug} className="text-center font-mono text-xs font-semibold text-brand-700">
                {product.code}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {requirements.map((requirement) => (
            <TableRow key={requirement.id}>
              <TableCell className="py-3.5 pl-6 font-medium text-brand-950">{requirement.label}</TableCell>
              {products.map((product) => (
                <TableCell key={product.slug} className="text-center">
                  <Rating value={suitability[product.slug][requirement.id]} />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
