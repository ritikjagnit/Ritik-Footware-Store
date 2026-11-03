import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Ruler, CheckCircle2, Info } from "lucide-react";

interface SizeGuideModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultGender?: "Men" | "Women" | "Kids" | "Unisex";
}

const MEN_SIZES = [
  { uk: "6", us: "7", eu: "40", cm: "24.5", inches: "9.6" },
  { uk: "7", us: "8", eu: "41", cm: "25.4", inches: "10.0" },
  { uk: "8", us: "9", eu: "42", cm: "26.2", inches: "10.3" },
  { uk: "9", us: "10", eu: "43", cm: "27.1", inches: "10.7" },
  { uk: "10", us: "11", eu: "44", cm: "27.9", inches: "11.0" },
  { uk: "11", us: "12", eu: "45", cm: "28.8", inches: "11.3" },
];

const WOMEN_SIZES = [
  { uk: "4", us: "6", eu: "37", cm: "22.9", inches: "9.0" },
  { uk: "5", us: "7", eu: "38", cm: "23.7", inches: "9.3" },
  { uk: "6", us: "8", eu: "39", cm: "24.6", inches: "9.7" },
  { uk: "7", us: "9", eu: "40", cm: "25.4", inches: "10.0" },
  { uk: "8", us: "10", eu: "41", cm: "26.2", inches: "10.3" },
];

const KIDS_SIZES = [
  { uk: "1", us: "2", eu: "33", cm: "20.5", age: "6-7 Yrs" },
  { uk: "2", us: "3", eu: "34", cm: "21.5", age: "7-8 Yrs" },
  { uk: "3", us: "4", eu: "35", cm: "22.2", age: "8-9 Yrs" },
  { uk: "4", us: "5", eu: "36", cm: "23.0", age: "9-10 Yrs" },
  { uk: "5", us: "6", eu: "37", cm: "23.8", age: "10-12 Yrs" },
];

export function SizeGuideModal({ open, onOpenChange, defaultGender = "Men" }: SizeGuideModalProps) {
  const initialTab = defaultGender === "Women" ? "women" : defaultGender === "Kids" ? "kids" : "men";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-card border border-border/70 p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
        <DialogHeader className="mb-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary mb-1">
            <Ruler className="w-4 h-4" /> Official Footwear Size Chart
          </div>
          <DialogTitle className="font-display text-2xl sm:text-3xl font-bold">
            Find Your Perfect Fit
          </DialogTitle>
          <DialogDescription className="text-muted-foreground text-sm">
            India uses UK sizing standards. Refer to the chart below to convert between UK, US, EU and Centimeter measurements.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue={initialTab} className="w-full">
          <TabsList className="grid grid-cols-3 mb-6 bg-secondary/70 p-1 rounded-xl">
            <TabsTrigger value="men" className="rounded-lg font-medium text-xs sm:text-sm">Men's Sizing</TabsTrigger>
            <TabsTrigger value="women" className="rounded-lg font-medium text-xs sm:text-sm">Women's Sizing</TabsTrigger>
            <TabsTrigger value="kids" className="rounded-lg font-medium text-xs sm:text-sm">Kids' Sizing</TabsTrigger>
          </TabsList>

          <TabsContent value="men" className="space-y-4">
            <div className="overflow-x-auto rounded-xl border border-border/50">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-secondary/40 text-muted-foreground font-semibold uppercase text-[11px] tracking-wider border-b border-border/50">
                  <tr>
                    <th className="p-3 font-bold text-primary">UK / India</th>
                    <th className="p-3">US</th>
                    <th className="p-3">EU</th>
                    <th className="p-3">Length (cm)</th>
                    <th className="p-3">Length (in)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {MEN_SIZES.map((row) => (
                    <tr key={row.uk} className="hover:bg-secondary/20 transition-colors">
                      <td className="p-3 font-bold text-foreground bg-primary/5">UK {row.uk}</td>
                      <td className="p-3 text-muted-foreground">{row.us}</td>
                      <td className="p-3 text-muted-foreground">{row.eu}</td>
                      <td className="p-3 text-muted-foreground">{row.cm} cm</td>
                      <td className="p-3 text-muted-foreground">{row.inches}"</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>

          <TabsContent value="women" className="space-y-4">
            <div className="overflow-x-auto rounded-xl border border-border/50">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-secondary/40 text-muted-foreground font-semibold uppercase text-[11px] tracking-wider border-b border-border/50">
                  <tr>
                    <th className="p-3 font-bold text-primary">UK / India</th>
                    <th className="p-3">US</th>
                    <th className="p-3">EU</th>
                    <th className="p-3">Length (cm)</th>
                    <th className="p-3">Length (in)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {WOMEN_SIZES.map((row) => (
                    <tr key={row.uk} className="hover:bg-secondary/20 transition-colors">
                      <td className="p-3 font-bold text-foreground bg-primary/5">UK {row.uk}</td>
                      <td className="p-3 text-muted-foreground">{row.us}</td>
                      <td className="p-3 text-muted-foreground">{row.eu}</td>
                      <td className="p-3 text-muted-foreground">{row.cm} cm</td>
                      <td className="p-3 text-muted-foreground">{row.inches}"</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>

          <TabsContent value="kids" className="space-y-4">
            <div className="overflow-x-auto rounded-xl border border-border/50">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-secondary/40 text-muted-foreground font-semibold uppercase text-[11px] tracking-wider border-b border-border/50">
                  <tr>
                    <th className="p-3 font-bold text-primary">UK / India</th>
                    <th className="p-3">US</th>
                    <th className="p-3">EU</th>
                    <th className="p-3">Foot Length</th>
                    <th className="p-3">Approx Age</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {KIDS_SIZES.map((row) => (
                    <tr key={row.uk} className="hover:bg-secondary/20 transition-colors">
                      <td className="p-3 font-bold text-foreground bg-primary/5">UK {row.uk}</td>
                      <td className="p-3 text-muted-foreground">{row.us}</td>
                      <td className="p-3 text-muted-foreground">{row.eu}</td>
                      <td className="p-3 text-muted-foreground">{row.cm} cm</td>
                      <td className="p-3 text-muted-foreground">{row.age}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>
        </Tabs>

        {/* How to measure guide */}
        <div className="mt-6 rounded-2xl glass p-4 sm:p-5 border border-border/50 space-y-3">
          <div className="font-semibold text-sm flex items-center gap-2 text-foreground">
            <Info className="w-4 h-4 text-primary" /> How to measure your foot at home:
          </div>
          <div className="grid sm:grid-cols-3 gap-3 text-xs text-muted-foreground">
            <div className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-primary/20 text-primary font-bold grid place-items-center shrink-0">1</span>
              <span>Place your foot on a white sheet of paper with heel against a wall.</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-primary/20 text-primary font-bold grid place-items-center shrink-0">2</span>
              <span>Mark the tip of your longest toe with a pencil perpendicular to sheet.</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-primary/20 text-primary font-bold grid place-items-center shrink-0">3</span>
              <span>Measure distance in CM with ruler and match with the table above.</span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 text-xs text-green-400">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Still confused? WhatsApp Ritik bhai anytime at <strong>+91 7666407223</strong> for personal size advice!</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}

