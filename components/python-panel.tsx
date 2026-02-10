"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { pythonScripts } from "@/lib/hotel-data"
import { cn } from "@/lib/utils"
import {
  Code2,
  Play,
  CheckCircle2,
  Terminal,
  Cpu,
  BarChart3,
  Brain,
  Package,
} from "lucide-react"
import { useState } from "react"

export function PythonPanel() {
  const [selectedScript, setSelectedScript] = useState(pythonScripts[0])
  const [showOutput, setShowOutput] = useState(false)

  const outputs: Record<string, string> = {
    "revenue_forecast.py": `>>> python revenue_forecast.py
Cargando datos historicos de SAGE X3...
Registros cargados: 772 filas x 4 columnas
Entrenando modelo LinearRegression...
R2 Score: 0.8734

Pronostico mensual:
  conservador:  $127,450.00
  esperado:     $156,780.00
  optimista:    $198,320.00

Modelo guardado en: models/revenue_lr_2026.pkl
Reporte exportado a: reports/forecast_feb2026.xlsx`,
    "guest_sentiment.py": `>>> python guest_sentiment.py
Analizando 2,340 resenas de huespedes...

  huesped     polaridad  subjetividad  clasificacion  keywords
  Carlos M.    0.85       0.65          Positivo       ['excellent','beautiful','rooms']
  Ana G.       0.10       0.55          Neutral        ['clean','slow','check-in']
  John S.      0.92       0.78          Positivo       ['amazing','spa','definitely']

Resumen:
  Positivas: 72.3% | Neutrales: 18.5% | Negativas: 9.2%
  Tema mas mencionado: "servicio" (342 menciones)
  Score promedio: 0.68 (Positivo)

Reporte guardado en: reports/sentiment_feb2026.xlsx`,
    "inventory_optimizer.py": `>>> python inventory_optimizer.py
Conectando a SAGE X3 - Modulo Inventario...
Calculando EOQ para 5 items...

  item                 demanda  eoq   punto_reorden  costo_anual
  Amenities            3000     775   500            $90,000.00
  Toallas              500      245   83             $90,000.00
  Sabanas              300      173   50             $90,000.00
  Minibar              1200     438   200            $115,200.00
  Productos limpieza   800      346   133            $48,000.00

Costo total anual: $433,200.00
Ahorro estimado con EOQ: $42,180.00 (9.7%)

Ordenes de compra generadas en SAGE X3: 3`
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10">
            <Code2 className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">Python - Analytics & Machine Learning</h2>
            <p className="text-sm text-muted-foreground">
              Scripts de analisis de datos, prediccion y optimizacion conectados a SAGE X3
            </p>
          </div>
        </div>
      </div>

      {/* Capabilities */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Card className="bg-card border-border">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10">
              <BarChart3 className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold text-card-foreground">Data Analytics</p>
              <p className="text-xs text-muted-foreground">pandas, numpy, matplotlib</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-accent/10">
              <Brain className="w-4 h-4 text-accent" />
            </div>
            <div>
              <p className="text-sm font-semibold text-card-foreground">Machine Learning</p>
              <p className="text-xs text-muted-foreground">scikit-learn, NLP, TextBlob</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-chart-3/10">
              <Cpu className="w-4 h-4 text-chart-3" />
            </div>
            <div>
              <p className="text-sm font-semibold text-card-foreground">Optimizacion</p>
              <p className="text-xs text-muted-foreground">scipy, EOQ, scheduling</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Scripts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {pythonScripts.map((script) => (
          <button
            key={script.name}
            type="button"
            onClick={() => {
              setSelectedScript(script)
              setShowOutput(false)
            }}
            className={cn(
              "w-full text-left p-4 rounded-lg border transition-all duration-200",
              selectedScript.name === script.name
                ? "bg-primary/5 border-primary/30"
                : "bg-card border-border hover:border-primary/20"
            )}
          >
            <div className="flex items-center gap-2 mb-2">
              <Terminal className="w-4 h-4 text-primary" />
              <span className="text-sm font-mono font-medium text-card-foreground">{script.name}</span>
            </div>
            <p className="text-xs text-muted-foreground mb-3">{script.description}</p>
            <div className="flex items-center gap-2 flex-wrap">
              {script.libraries.map((lib) => (
                <Badge
                  key={lib}
                  variant="outline"
                  className="text-xs bg-muted text-muted-foreground border-border"
                >
                  <Package className="w-3 h-3 mr-1" />
                  {lib}
                </Badge>
              ))}
            </div>
            <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
              <CheckCircle2 className="w-3 h-3 text-accent" />
              <span>{script.status} - {script.lastRun}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Code Viewer */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base font-semibold text-card-foreground flex items-center gap-2">
                <Terminal className="w-4 h-4" />
                {selectedScript.name}
              </CardTitle>
              <CardDescription className="text-sm text-muted-foreground mt-1">
                {selectedScript.language} | {selectedScript.description}
              </CardDescription>
            </div>
            <button
              type="button"
              onClick={() => setShowOutput(!showOutput)}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors",
                showOutput
                  ? "bg-accent text-accent-foreground"
                  : "bg-primary text-primary-foreground hover:bg-primary/90"
              )}
            >
              <Play className="w-3.5 h-3.5" />
              {showOutput ? "Ver Codigo" : "Ejecutar"}
            </button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg overflow-hidden border border-border">
            {/* Terminal header */}
            <div className="flex items-center gap-2 px-4 py-2 bg-sidebar border-b border-sidebar-border">
              <div className="w-3 h-3 rounded-full bg-destructive/80" />
              <div className="w-3 h-3 rounded-full bg-chart-3/80" />
              <div className="w-3 h-3 rounded-full bg-accent/80" />
              <span className="text-xs text-sidebar-foreground ml-2 font-mono">
                {showOutput ? "Output" : selectedScript.name}
              </span>
            </div>
            {/* Code / Output */}
            <pre className="bg-sidebar text-sidebar-foreground p-4 overflow-x-auto text-xs leading-relaxed font-mono max-h-96">
              <code>{showOutput ? outputs[selectedScript.name] : selectedScript.code}</code>
            </pre>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
