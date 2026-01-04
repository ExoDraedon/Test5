"use client"

import { useState, useEffect, useRef } from "react"
import config from "./launcher-config.json"

type SplashPhase = "enter" | "visible" | "exit" | "done"

interface Server {
  id: string
  name: string
  ip: string
  port?: string
  icon?: string
  color?: string
}

interface LauncherElement {
  id: string
  type: "text" | "image" | "button"
  content: string
  x: number
  y: number
  fontSize?: number
  color?: string
  fontFamily?: string
  width?: number
  height?: number
  bgColor?: string
  borderRadius?: number
  src?: string
  imageWidth?: number
  imageHeight?: number
}

export default function Launcher() {
  const [splashPhase, setSplashPhase] = useState<SplashPhase>("enter")
  const [showContent, setShowContent] = useState(false)
  const [selectedServer, setSelectedServer] = useState<Server | null>(null)
  const [isHoveringPlay, setIsHoveringPlay] = useState(false)
  const hasAnimated = useRef(false)
  
  const splashConfig = (config as any).splashScreen || { enabled: false }
  const servers: Server[] = (config as any).servers?.items || []
  const elements: LauncherElement[] = (config as any).elements || []
  const background = (config as any).background || { type: "color", color: "#0a0a0f" }

  useEffect(() => {
    if (servers.length > 0 && !selectedServer) {
      setSelectedServer(servers[0])
    }
  }, [servers, selectedServer])

  useEffect(() => {
    if (!splashConfig.enabled || hasAnimated.current) {
      setSplashPhase("done")
      setShowContent(true)
      return
    }

    hasAnimated.current = true
    const enterDuration = splashConfig.animationDuration || 1000
    const visibleDuration = splashConfig.duration || 2000

    setTimeout(() => setSplashPhase("visible"), enterDuration)
    setTimeout(() => setSplashPhase("exit"), enterDuration + visibleDuration)
    setTimeout(() => {
      setSplashPhase("done")
      setShowContent(true)
    }, enterDuration + visibleDuration + 500)

    return () => {}
  }, [splashConfig])

  const handleSkip = () => {
    setSplashPhase("done")
    setShowContent(true)
  }

  const handlePlay = () => {
    if (!selectedServer) return
    const serverUrl = selectedServer.port 
      ? selectedServer.ip + ":" + selectedServer.port
      : selectedServer.ip
    window.location.href = "minecraft://connect/?serverUrl=" + encodeURIComponent(serverUrl)
  }

  const getBackgroundStyle = () => {
    if (background.type === "image" && background.url) {
      return {
        backgroundImage: "url(" + background.url + ")",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }
    }
    if (background.type === "gradient" && background.gradient) {
      const g = background.gradient
      const colors = g.colors.map((c: any) => c.color + " " + c.position + "%").join(", ")
      const gradientStr = g.type === "radial" 
        ? "radial-gradient(circle, " + colors + ")"
        : "linear-gradient(" + (g.angle || 180) + "deg, " + colors + ")"
      return { backgroundImage: gradientStr }
    }
    return { backgroundColor: background.color || "#0a0a0f" }
  }

  const getAnimationClass = (phase: SplashPhase) => {
    const anim = splashConfig.animation || "fadeIn"
    const exitAnim = splashConfig.exitAnimation || "fadeOut"
    
    if (phase === "enter") {
      if (anim === "tvEffect") return "animate-tvTurnOn"
      if (anim === "glitch") return "animate-glitchIn"
      if (anim === "scaleUp") return "animate-scaleUp"
      if (anim === "slideUp") return "animate-slideUp"
      if (anim === "bounce") return "animate-bounce"
      return "animate-fadeIn"
    }
    if (phase === "exit") {
      if (exitAnim === "scaleDown") return "animate-scaleDown"
      return "animate-fadeOut"
    }
    return ""
  }

  // Splash Screen
  if (splashPhase !== "done") {
    return (
      <div 
        className="fixed inset-0 flex items-center justify-center"
        style={{ 
          background: splashConfig.gradient?.enabled 
            ? "linear-gradient(" + (splashConfig.gradient.angle || 180) + "deg, " + (splashConfig.gradient.from || "#0a0a0f") + ", " + (splashConfig.gradient.to || "#1a1a2e") + ")"
            : splashConfig.backgroundColor || "#0a0a0f"
        }}
        onClick={splashConfig.skipEnabled ? handleSkip : undefined}
      >
        <div className={"flex flex-col items-center " + getAnimationClass(splashPhase)}>
          {splashConfig.logoType === "image" && splashConfig.logoImage ? (
            <img 
              src={splashConfig.logoImage || "/placeholder.svg"} 
              alt="Logo"
              style={{ 
                width: splashConfig.logoSize || 120,
                height: splashConfig.logoSize || 120,
              }}
            />
          ) : (
            <div 
              className="font-bold"
              style={{ 
                fontSize: (splashConfig.logoSize || 48) + "px",
                color: splashConfig.textColor || "#ffffff",
                textShadow: splashConfig.glow?.enabled 
                  ? "0 0 " + (splashConfig.glow.size || 20) + "px " + (splashConfig.glow.color || "#00d4ff")
                  : "none"
              }}
            >
              {splashConfig.logoText || (config as any).name || "Mi Launcher"}
            </div>
          )}
          {splashConfig.subtitle && (
            <div 
              className="mt-4 animate-fadeIn"
              style={{ 
                color: splashConfig.subtitleColor || "rgba(255,255,255,0.6)",
                animationDelay: "0.3s"
              }}
            >
              {splashConfig.subtitle}
            </div>
          )}
        </div>
        {splashConfig.skipEnabled && (
          <div className="absolute bottom-8 text-white/40 text-sm">
            Clic para saltar
          </div>
        )}
        {/* Watermark */}
        <div className="absolute bottom-2 right-2 text-white/20 text-xs">
          Creado con EXO Launcher
        </div>
      </div>
    )
  }

  // Main Launcher
  return (
    <div className="fixed inset-0" style={getBackgroundStyle()}>
      {/* Background overlay */}
      {background.overlay && (
        <div 
          className="absolute inset-0" 
          style={{ backgroundColor: "rgba(0,0,0," + (background.overlay / 100) + ")" }} 
        />
      )}

      {/* Canvas Elements */}
      <div className="absolute inset-0">
        {elements.map((el) => {
          if (el.type === "text") {
            return (
              <div
                key={el.id}
                className="absolute whitespace-pre-wrap"
                style={{
                  left: el.x + "%",
                  top: el.y + "%",
                  fontSize: (el.fontSize || 16) + "px",
                  color: el.color || "#ffffff",
                  fontFamily: el.fontFamily || "inherit",
                  transform: "translate(-50%, -50%)",
                }}
              >
                {el.content}
              </div>
            )
          }

          if (el.type === "image") {
            return (
              <img
                key={el.id}
                src={el.src || "/placeholder.svg"}
                alt=""
                className="absolute object-contain"
                style={{
                  left: el.x + "%",
                  top: el.y + "%",
                  width: (el.imageWidth || 100) + "px",
                  height: (el.imageHeight || 100) + "px",
                  transform: "translate(-50%, -50%)",
                }}
              />
            )
          }

          if (el.type === "button") {
            return (
              <button
                key={el.id}
                onClick={handlePlay}
                onMouseEnter={() => setIsHoveringPlay(true)}
                onMouseLeave={() => setIsHoveringPlay(false)}
                className="absolute font-bold transition-all duration-200"
                style={{
                  left: el.x + "%",
                  top: el.y + "%",
                  transform: "translate(-50%, -50%)" + (isHoveringPlay ? " scale(1.05)" : ""),
                  fontSize: (el.fontSize || 18) + "px",
                  color: el.color || "#000000",
                  backgroundColor: el.bgColor || "#00d4ff",
                  width: (el.width || 150) + "px",
                  height: (el.height || 50) + "px",
                  borderRadius: (el.borderRadius || 12) + "px",
                  boxShadow: isHoveringPlay 
                    ? "0 0 30px " + (el.bgColor || "#00d4ff") + "80"
                    : "0 4px 15px rgba(0,0,0,0.3)",
                }}
              >
                {el.content || "JUGAR"}
              </button>
            )
          }

          return null
        })}
      </div>

      {/* Server selector */}
      {servers.length > 1 && (
        <div className="absolute bottom-4 left-4 flex gap-2">
          {servers.map((server) => (
            <button
              key={server.id}
              onClick={() => setSelectedServer(server)}
              className={"px-4 py-2 rounded-lg transition-all " + 
                (selectedServer?.id === server.id 
                  ? "bg-cyan-500 text-black" 
                  : "bg-white/10 text-white hover:bg-white/20"
                )
              }
            >
              {server.name}
            </button>
          ))}
        </div>
      )}

      {/* Watermark */}
      <div className="absolute bottom-2 right-2 text-white/20 text-xs pointer-events-none">
        Creado con EXO Launcher
      </div>
    </div>
  )
}
