"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { n8nWorkflows } from "@/lib/hotel-data"
import { cn } from "@/lib/utils"
import {
  GitBranch,
  Play,
  Pause,
  CheckCircle2,
  Clock,
  Zap,
  ArrowRight,
  Activity,
} from "lucide-react"
import { useState } from "react"

export function N8NPanel() {
  const [selectedWorkflow, setSelectedWorkflow] = useState(n8nWorkflows[0])

  const totalExecutions = n8nWorkflows.reduce((sum, w) => sum + w.executions, 0)
  const avgSuccess = (n8nWorkflows.reduce((sum, w) => sum + w.successRate, 0) / n8nWorkflows.length).toFixed(1)
  const activeCount = n8nWorkflows.filter((w) => w.status === "activo").length

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10">
            <GitBranch className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">N8N - Automatizacion de Workflows</h2>
            <p className="text-sm text-muted-foreground">
              Flujos automatizados que conectan SAGE X3, Python y herramientas ofimaticas
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Card className="bg-card border-border">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10">
              <Zap className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-card-foreground">{totalExecutions.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Ejecuciones totales</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-accent/10">
              <CheckCircle2 className="w-4 h-4 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold text-card-foreground">{avgSuccess}%</p>
              <p className="text-xs text-muted-foreground">Tasa de exito promedio</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-chart-3/10">
              <Activity className="w-4 h-4 text-chart-3" />
            </div>
            <div>
              <p className="text-2xl font-bold text-card-foreground">{activeCount}/{n8nWorkflows.length}</p>
              <p className="text-xs text-muted-foreground">Workflows activos</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Workflow list + detail */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Workflow List */}
        <div className="lg:col-span-2 flex flex-col gap-2">
          <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-1">
            Workflows Configurados
          </h3>
          {n8nWorkflows.map((wf) => (
            <button
              key={wf.id}
              type="button"
              onClick={() => setSelectedWorkflow(wf)}
              className={cn(
                "w-full text-left p-3 rounded-lg border transition-all duration-200",
                selectedWorkflow.id === wf.id
                  ? "bg-primary/5 border-primary/30"
                  : "bg-card border-border hover:border-primary/20"
              )}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-card-foreground">{wf.name}</span>
                {wf.status === "activo" ? (
                  <Play className="w-3.5 h-3.5 text-accent" />
                ) : (
                  <Pause className="w-3.5 h-3.5 text-muted-foreground" />
                )}
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span>{wf.trigger}</span>
                <span>{wf.executions.toLocaleString()} ejecuciones</span>
              </div>
            </button>
          ))}
        </div>

        {/* Workflow Detail */}
        <Card className="lg:col-span-3 bg-card border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base font-semibold text-card-foreground">
                  {selectedWorkflow.name}
                </CardTitle>
                <CardDescription className="text-sm text-muted-foreground mt-1">
                  {selectedWorkflow.description}
                </CardDescription>
              </div>
              <Badge
                variant="outline"
                className={cn(
                  "text-xs font-medium",
                  selectedWorkflow.status === "activo"
                    ? "bg-accent/10 text-accent border-accent/20"
                    : "bg-muted text-muted-foreground border-border"
                )}
              >
                {selectedWorkflow.status === "activo" ? "Activo" : "Pausado"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            {/* Workflow info */}
            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">Trigger:</span>
                <span className="text-card-foreground font-medium">{selectedWorkflow.trigger}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Zap className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">Exito:</span>
                <span className="text-card-foreground font-medium">{selectedWorkflow.successRate}%</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Activity className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">Ejecuciones:</span>
                <span className="text-card-foreground font-medium">{selectedWorkflow.executions.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">Ultima:</span>
                <span className="text-card-foreground font-medium font-mono text-xs">{selectedWorkflow.lastRun}</span>
              </div>
            </div>

            {/* Workflow Steps Visual */}
            <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">
              Pasos del Workflow
            </h4>
            <div className="flex flex-col gap-0">
              {selectedWorkflow.steps.map((step, i) => (
                <div key={step} className="flex items-start gap-3">
                  <div className="flex flex-col items-center">
                    <div className={cn(
                      "flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold shrink-0",
                      i === 0
                        ? "bg-primary text-primary-foreground"
                        : i === selectedWorkflow.steps.length - 1
                        ? "bg-accent text-accent-foreground"
                        : "bg-muted text-muted-foreground"
                    )}>
                      {i + 1}
                    </div>
                    {i < selectedWorkflow.steps.length - 1 && (
                      <div className="w-px h-6 bg-border" />
                    )}
                  </div>
                  <div className="pt-1">
                    <p className="text-sm text-card-foreground">{step}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
