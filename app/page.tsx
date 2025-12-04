'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Lenis from '@studio-freight/lenis'

export default function Home() {
  const [isDark, setIsDark] = useState(true)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [firstTextProgress, setFirstTextProgress] = useState(0) // 0-1，第一个文字淡出进度
  const [secondTextProgress, setSecondTextProgress] = useState(0) // 0-1，第二个文字淡入进度
  const [showNewText, setShowNewText] = useState(false)
  const [imageEffectProgress, setImageEffectProgress] = useState(0) // 0-1，图片效果进度
  const [scrollAmount, setScrollAmount] = useState(0) // 自定义滚动量
  const [pageScrollProgress, setPageScrollProgress] = useState(0) // 页面滚动进度，用于图片移动到红框位置
  const [firstViewportProgress, setFirstViewportProgress] = useState(0) // 首页内容消失进度（850-1450px）
  const [imagesFadeProgress, setImagesFadeProgress] = useState(0) // 图片和文字向上消失进度（900-1100px）
  const [pageHeight, setPageHeight] = useState(0) // 页面总高度
  const [viewportHeight, setViewportHeight] = useState(0) // 视口高度
  const [selectedImage, setSelectedImage] = useState<any>(null) // 选中的图片信息
  const [mouseTrail, setMouseTrail] = useState<Array<{x: number, y: number, id: number}>>([]) // 鼠标拖尾
  const [stars, setStars] = useState<Array<{x: number, y: number, id: number, size: number, delay: number}>>([]) // 星星闪烁

  const scrollAmountRef = useRef(0)
  const isCustomScrollActiveRef = useRef(true)
  const trailIdRef = useRef(0)
  const starIdRef = useRef(0)
  const fixedImageRef = useRef<HTMLDivElement>(null)
  const gridSlot1Ref = useRef<HTMLDivElement>(null)
  const lenisRef = useRef<Lenis | null>(null)

  // 图片元数据 - 首页大图使用
  const imageData = {
    'pexels-724211268-34685028.jpg': {
      title: '森林中的鹿',
      person: '野生动物',
      time: '2024年3月15日',
      location: '黄石国家公园',
      description: '清晨时分，一只梅花鹿在森林中静静觅食。阳光透过树叶洒在它身上，形成美丽的光影。'
    },
    'pexels-bayfilm9-18567086.jpg': {
      title: '黑白肖像',
      person: '未知模特',
      time: '2024年2月20日',
      location: '工作室',
      description: '经典的黑白肖像摄影，捕捉了人物深邃的眼神和独特的气质。'
    },
    'pexels-bayfilm9-18567381.jpg': {
      title: '灰调人像',
      person: 'Sarah Chen',
      time: '2024年1月10日',
      location: '城市街头',
      description: '街头摄影作品，展现了都市生活中的宁静时刻。'
    },
    'pexels-francogarciafilms-31219748.jpg': {
      title: '复古车轮',
      person: '静物摄影',
      time: '2023年12月5日',
      location: '古董市场',
      description: '一个充满历史感的车轮特写，展现了时光的痕迹和工业美学。'
    },
    'pexels-iamllwyd-34303765.jpg': {
      title: '自然风光',
      person: '风景摄影',
      time: '2024年4月2日',
      location: '挪威峡湾',
      description: '壮丽的自然景观，山川与湖泊交相辉映，令人心旷神怡。'
    },
    'pexels-jay-soundo-2148060180-34623110.jpg': {
      title: '蒲公英',
      person: '微距摄影',
      time: '2024年5月18日',
      location: '郊外草地',
      description: '微距镜头下的蒲公英，展现了大自然微小世界的精致与美丽。'
    },
    'pexels-joao-aldeia-1232168247-22775998.jpg': {
      title: '城市夜景',
      person: '建筑摄影',
      time: '2024年3月28日',
      location: '都市中心',
      description: '夜幕降临时的城市景观，灯光与建筑构成了独特的都市美学。'
    },
    'pexels-leylahasanle-34666228.jpg': {
      title: '极简主义',
      person: '艺术摄影',
      time: '2024年2月20日',
      location: '画廊',
      description: '少即是多，用最简单的构图表达最深刻的意境。'
    },
    'pexels-stephen-leonardi-587681991-28614262.jpg': {
      title: '秋日私语',
      person: '风景摄影',
      time: '2023年11月15日',
      location: '森林公园',
      description: '金黄色的落叶铺满小径，聆听秋天独特的声音。'
    },
    'pexels-fidan-nazim-qizi-134456769-32389269.jpg': {
      title: '静谧时刻',
      person: '生活记录',
      time: '2024-01-05',
      location: '家中',
      description: '午后的阳光洒在角落，享受片刻的宁静。'
    },
    'pexels-laurachouette-34190307.jpg': {
      title: '人像摄影',
      person: '模特',
      time: '2024-01-10',
      location: '户外',
      description: '捕捉眼神中的光芒，定格人物最真实的情感瞬间。'
    }
  }

  // 文章数据 - 列表使用
  const articles = [
    {
      title: "静谧的森林",
      description: "探索大自然的宁静与和谐，感受清晨阳光穿透树叶的温暖。",
      date: "2024-03-15",
      image: "/images/pexels-bayfilm9-18567381.jpg"
    },
    {
      title: "工业美学",
      description: "从废弃的机械中发现几何之美，记录时光留下的痕迹。",
      date: "2023-12-05",
      image: "/images/pexels-francogarciafilms-31219748.jpg"
    },
    {
      title: "远方的山川",
      description: "跨越山海，寻找心中的那片净土，记录旅途中的壮丽风景。",
      date: "2024-04-02",
      image: "/images/pexels-iamllwyd-34303765.jpg"
    },
    {
      title: "微观世界",
      description: "低头俯视，在微小的花草中发现另一个宏大的宇宙。",
      date: "2024-05-18",
      image: "/images/pexels-jay-soundo-2148060180-34623110.jpg"
    }
  ]

  const natureArticles = [
    {
      title: "城市夜归人",
      description: "霓虹灯下的孤独身影，讲述着都市夜归人的故事。",
      date: "2024-03-28",
      image: "/images/pexels-joao-aldeia-1232168247-22775998.jpg"
    },
    {
      title: "人像摄影",
      description: "捕捉眼神中的光芒，定格人物最真实的情感瞬间。",
      date: "2024-01-10",
      image: "/images/pexels-laurachouette-34190307.jpg"
    },
    {
      title: "极简主义",
      description: "少即是多，用最简单的构图表达最深刻的意境。",
      date: "2024-02-20",
      image: "/images/pexels-leylahasanle-34666228.jpg"
    },
    {
      title: "秋日私语",
      description: "金黄色的落叶铺满小径，聆听秋天独特的声音。",
      date: "2023-11-15",
      image: "/images/pexels-stephen-leonardi-587681991-28614262.jpg"
    }
  ]

  useEffect(() => {
    // 初始化 Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    })
    
    lenisRef.current = lenis

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2 // -1 to 1
      const y = (e.clientY / window.innerHeight - 0.5) * 2 // -1 to 1
      setMousePosition({ x, y })
      
      // 添加鼠标拖尾点
      const newTrail = {
        x: e.clientX,
        y: e.clientY,
        id: trailIdRef.current++
      }
      
      setMouseTrail(prev => {
        const updated = [...prev, newTrail]
        // 只保留最近的8个点，让拖尾更短更自然
        return updated.slice(-8)
      })
      
      // 随机生成星星（20%概率）
      if (Math.random() < 0.2) {
        const offsetX = (Math.random() - 0.5) * 30 // 随机偏移 -15px 到 15px
        const offsetY = (Math.random() - 0.5) * 30
        const newStar = {
          x: e.clientX + offsetX,
          y: e.clientY + offsetY,
          id: starIdRef.current++,
          size: Math.random() * 3 + 2, // 随机大小 2-5px
          delay: Math.random() * 0.3 // 随机延迟 0-0.3s
        }
        
        setStars(prev => [...prev, newStar])
        
        // 1秒后自动移除这个星星
        setTimeout(() => {
          setStars(prev => prev.filter(s => s.id !== newStar.id))
        }, 1000)
      }
    }

    const updatePageHeight = () => {
      setPageHeight(document.documentElement.scrollHeight)
      setViewportHeight(window.innerHeight)
    }

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      // 更新页面高度
      updatePageHeight()
      
      // 如果向上滚动回到840px以下（留出10px缓冲区，防止在850px处反复横跳），重新激活自定义滚动
      if (currentScrollY < 840) {
        // 同步 scrollAmountRef，确保回滚时状态一致
        scrollAmountRef.current = currentScrollY
        
        // 如果之前已经移除了wheel监听器，重新添加
        // if (!isCustomScrollActiveRef.current) {
        //   window.addEventListener('wheel', handleWheel, { passive: false })
        //   isCustomScrollActiveRef.current = true
        // }
        
        // 同步所有状态，确保回滚时UI正确显示
        const firstProgress = Math.min(currentScrollY / 150, 1)
        const secondProgress = currentScrollY >= 100
          ? Math.min((currentScrollY - 100) / 150, 1)
          : 0
        const imageProgress = currentScrollY > 300 
          ? Math.min((currentScrollY - 300) / 550, 1) 
          : 0
        
        setScrollAmount(currentScrollY)
        setFirstTextProgress(firstProgress)
        setSecondTextProgress(secondProgress)
        setImageEffectProgress(imageProgress)
        
        if (secondProgress > 0.5) {
          setShowNewText(true)
        } else {
          setShowNewText(false)
        }
      } else {
        // 页面滚动超过850px时，确保ref也更新
        scrollAmountRef.current = 850
      }
      
      // 计算页面滚动进度（从850px开始，到滚动结束）- 接上自定义滚动
      const scrollStart = 850
      // 使用 150vh 作为过渡距离，显著减慢动画速度
      // 添加安全检查，确保 spacerHeight 始终为正数
      let spacerHeight = 1500
      if (typeof window !== 'undefined' && window.innerHeight) {
        spacerHeight = window.innerHeight * 1.5
      }
      // 防止过小导致计算异常
      spacerHeight = Math.max(spacerHeight, 100)
      
      const scrollEnd = scrollStart + spacerHeight
      
      const progress = currentScrollY >= scrollStart
        ? Math.min((currentScrollY - scrollStart) / spacerHeight, 1)
        : 0
      setPageScrollProgress(progress)
      
      // 计算首页内容消失进度
      const firstViewportProgressValue = progress
      setFirstViewportProgress(firstViewportProgressValue)
      
      // 计算图片和文字向上消失进度
      const imagesFadeStart = 900
      const imagesFadeEnd = 1100
      const imagesFadeProgressValue = currentScrollY >= imagesFadeStart
        ? Math.min((currentScrollY - imagesFadeStart) / (imagesFadeEnd - imagesFadeStart), 1)
        : 0
      setImagesFadeProgress(imagesFadeProgressValue)

      // 处理 Fixed Image 3 到 Grid Slot 1 的精确追踪动画
      if (fixedImageRef.current && gridSlot1Ref.current) {
        if (progress > 0) {
          const gridRect = gridSlot1Ref.current.getBoundingClientRect()
          const viewportWidth = window.innerWidth
          const viewportHeight = window.innerHeight
          
          // 初始状态 (Right Middle): right: 8vw, top: 28vh, width: 15vw
          const startLeft = viewportWidth * 0.77 // 100 - 8 - 15 = 77vw
          const startTop = viewportHeight * 0.28
          const startWidth = viewportWidth * 0.15
          
          // 插值计算
          // 使用线性插值以匹配滚动速度
          const p = progress
          
          // 计算 Grid Slot 1 在滚动结束时的预测位置
          // 当 progress=1 时，gridRect.top 应该是 FinalTop
          // 当前 gridRect.top = FinalTop + (1-p) * spacerHeight
          // 所以 FinalTop = gridRect.top - (1-p) * spacerHeight
          const finalGridTop = gridRect.top - (1 - p) * spacerHeight
          
          const currentLeft = startLeft + (gridRect.left - startLeft) * p
          // 线性过渡：从 startTop 到 finalGridTop
          const currentTop = startTop + (finalGridTop - startTop) * p
          const currentWidth = startWidth + (gridRect.width - startWidth) * p
          
          // 应用样式
          fixedImageRef.current.style.left = `${currentLeft}px`
          fixedImageRef.current.style.top = `${currentTop}px`
          fixedImageRef.current.style.width = `${currentWidth}px`
          fixedImageRef.current.style.right = 'auto' // 清除 right
          
          // Scale 插值: 1.4 (max effect) -> 1 (grid)
          const currentScale = 1 + 0.4 * (1 - p)
          fixedImageRef.current.style.transform = `scale(${currentScale})`
          
          // Opacity 处理
          fixedImageRef.current.style.opacity = p > 0.98 ? '0' : '1' // 稍微延迟隐藏
          
        } else {
          // 重置为 React 控制的样式（手动恢复初始值以避免 React 状态同步问题）
          // 必须显式设置回初始值，因为之前可能被设置为 'auto' 或其他动态值
          if (fixedImageRef.current.style.left !== '') fixedImageRef.current.style.left = ''
          fixedImageRef.current.style.right = '8vw' // 恢复初始 right
          fixedImageRef.current.style.top = '28vh'  // 恢复初始 top
          fixedImageRef.current.style.width = '15vw' // 恢复初始 width
          fixedImageRef.current.style.transform = '' // 让 React 接管 transform
          fixedImageRef.current.style.opacity = '1'
        }
      }
    }

    const handleResize = () => {
      updatePageHeight()
    }

    // 初始化scrollAmountRef
    scrollAmountRef.current = window.scrollY
    
    // 移除 handleWheel 的拦截逻辑，让 Lenis 接管滚动
    const handleWheel = (e: WheelEvent) => {
      // 仅用于触发可能的逻辑，不再拦截滚动
      // 如果 scrollAmountRef >= 850，不阻止默认行为，允许正常滚动
    }
    
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleResize)
    // window.addEventListener('wheel', handleWheel, { passive: false }) // 移除 wheel 监听
    handleScroll() // 初始化
    updatePageHeight() // 初始化页面高度
    
    // 定时清理拖尾
    const trailInterval = setInterval(() => {
      setMouseTrail(prev => {
        if (prev.length > 0) {
          return prev.slice(1) // 移除最老的点
        }
        return prev
      })
    }, 30) // 每30ms移除一个点，更快消失
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
      // window.removeEventListener('wheel', handleWheel)
      clearInterval(trailInterval)
      if (lenisRef.current) {
        lenisRef.current.destroy()
      }
    }
  }, [])

  // 计算图片的3D偏移量
  const getImageTransform = (intensity: number = 1) => {
    const moveX = mousePosition.x * intensity * 15 // 移动幅度（减小以更微妙）
    const moveY = mousePosition.y * intensity * 15
    return {
      transform: `translate3d(${moveX}px, ${moveY}px, 0)`,
      transition: 'transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)', // 更流畅的缓动
    }
  }

  // 处理图片点击
  const handleImageClick = (input: any) => {
    if (typeof input === 'string') {
      // 旧逻辑：传入的是图片路径
      const fileName = input.split('/').pop() || ''
      const info = imageData[fileName as keyof typeof imageData]
      if (info) {
        setSelectedImage({
          src: input,
          ...info
        })
      }
    } else {
      // 新逻辑：传入的是文章对象
      setSelectedImage({
        src: input.image,
        title: input.title,
        person: '摄影作品', // 默认值
        time: input.date,
        location: '未知地点', // 默认值
        description: input.description
      })
    }
  }

  return (
    <main className="bg-[#0a0a0a] relative">
      {/* 鼠标彗星拖尾效果 */}
      {mouseTrail.map((point, index) => {
        const progress = index / Math.max(mouseTrail.length - 1, 1)
        const size = 6 * (1 - progress) + 1.5 // 从6px渐变到1.5px，更小更自然
        const opacity = (1 - progress) * 0.5 // 从0.5渐变到0，更淡
        
        return (
          <div
            key={point.id}
            className="fixed pointer-events-none z-[300]"
            style={{
              left: point.x,
              top: point.y,
              width: size,
              height: size,
              borderRadius: '50%',
              background: `radial-gradient(circle, rgba(255,255,255,${opacity * 0.9}) 0%, rgba(138,180,248,${opacity * 0.6}) 50%, rgba(59,130,246,${opacity * 0.2}) 100%)`,
              boxShadow: `0 0 ${size * 1.5}px rgba(59,130,246,${opacity * 0.4})`,
              transform: 'translate(-50%, -50%)',
              transition: 'all 0.08s ease-out',
            }}
          />
        )
      })}

      {/* 星星闪烁效果 */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="fixed pointer-events-none z-[300]"
          style={{
            left: star.x,
            top: star.y,
            width: star.size,
            height: star.size,
            transform: 'translate(-50%, -50%)',
            animation: `twinkle 0.8s ease-in-out ${star.delay}s`,
          }}
        >
          {/* 星星形状 */}
          <div
            style={{
              width: '100%',
              height: '100%',
              position: 'relative',
            }}
          >
            {/* 十字交叉光芒 */}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: '100%',
                height: '2px',
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.9), transparent)',
                transform: 'translate(-50%, -50%)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: '2px',
                height: '100%',
                background: 'linear-gradient(180deg, transparent, rgba(255,255,255,0.9), transparent)',
                transform: 'translate(-50%, -50%)',
              }}
            />
            {/* 中心亮点 */}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: star.size * 0.4,
                height: star.size * 0.4,
                borderRadius: '50%',
                background: 'rgba(255,255,255,1)',
                boxShadow: `0 0 ${star.size * 2}px rgba(255,255,255,0.8), 0 0 ${star.size * 4}px rgba(138,180,248,0.4)`,
                transform: 'translate(-50%, -50%)',
              }}
            />
          </div>
        </div>
      ))}

      {/* 图片信息模态框 */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <div 
            className="relative bg-[#1a1a1a] rounded-2xl p-8 max-w-4xl w-[90vw] max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 关闭按钮 */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="grid md:grid-cols-2 gap-8">
              {/* 图片 */}
              <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  fill
                  className="object-cover"
                  sizes="50vw"
                />
              </div>

              {/* 信息 */}
              <div className="flex flex-col justify-center space-y-6">
                <h2 className="text-3xl font-light text-white" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>
                  {selectedImage.title}
                </h2>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-white/50 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <div>
                      <p className="text-white/50 text-sm" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>人物/主题</p>
                      <p className="text-white text-lg" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>{selectedImage.person}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-white/50 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <p className="text-white/50 text-sm" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>拍摄时间</p>
                      <p className="text-white text-lg" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>{selectedImage.time}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-white/50 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <div>
                      <p className="text-white/50 text-sm" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>拍摄地点</p>
                      <p className="text-white text-lg" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>{selectedImage.location}</p>
                    </div>
                  </div>
                </div>

                <p className="text-white/70 text-base leading-relaxed pt-4 border-t border-white/10" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>
                  {selectedImage.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 调试信息 - 已隐藏 */}
      {false && (
        <div className="fixed top-20 left-4 z-[100] text-white text-xs bg-black/50 p-2 rounded">
          自定义滚动: {Math.round(scrollAmount)}px<br/>
          页面滚动: {Math.round(typeof window !== 'undefined' ? window.scrollY : 0)}px<br/>
          页面总高度: {Math.round(pageHeight)}px<br/>
          视口高度: {Math.round(viewportHeight)}px<br/>
          页面滚动进度: {Math.round(pageScrollProgress * 100)}%<br/>
          首页消失进度: {Math.round(firstViewportProgress * 100)}%<br/>
          图片消失进度: {Math.round(imagesFadeProgress * 100)}%<br/>
          第一个文字进度: {Math.round(firstTextProgress * 100)}%<br/>
          第二个文字进度: {Math.round(secondTextProgress * 100)}%<br/>
          图片进度: {Math.round(imageEffectProgress * 100)}%
        </div>
      )}
      
      {/* 占位元素 - 对应自定义滚动的距离 */}
      <div style={{ height: '850px' }}></div>
  
      {/* 间隔区 - 显著增加高度以减慢动画速度 */}
      <div style={{ height: '150vh' }}></div>
        
      {/* 第一个视口 - 固定定位，滚动时保持在视口中 */}
      <div 
        className="fixed top-0 left-0 w-full h-screen" 
        style={{ 
          zIndex: 10,
          transform: `translateY(${-firstViewportProgress * 60}vh)`,
          opacity: 1 - firstViewportProgress,
          transition: 'transform 0.1s ease-out, opacity 0.1s ease-out',
          pointerEvents: firstViewportProgress > 0.5 ? 'none' : 'auto',
        }}
      >
        <div className="relative w-full h-full" style={{ height: '56.25vw', minHeight: '100vh' }}>
        
        {/* Header */}
        <header className="absolute top-0 left-0 right-0 z-50 px-[3vw] py-[2vh] flex items-center justify-between bg-[#0a0a0a]/80 backdrop-blur-sm">
          {/* Logo */}
          <div className="text-white text-[1.2vw] font-normal tracking-wide" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>
            COSMOS<sup className="text-[0.6vw] align-super">®</sup>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-[1.5vw]">
            <Link href="#" className="text-white/70 hover:text-white text-[0.9vw] transition-colors" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>
              宣言
            </Link>
            <Link href="#" className="text-white/70 hover:text-white text-[0.9vw] transition-colors" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>
              职业生涯
            </Link>
            <a 
              href="#discover" 
              onClick={(e) => {
                e.preventDefault()
                const element = document.getElementById('discover')
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' })
                }
              }}
              className="text-white/70 hover:text-white text-[0.9vw] transition-colors" 
              style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}
            >
              发现
            </a>
            <Link href="#" className="text-white/70 hover:text-white text-[0.9vw] transition-colors" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>
              登录
            </Link>
            <Link
              href="#"
              className="bg-white text-black px-[1.2vw] py-[0.6vh] rounded text-[0.9vw] hover:bg-gray-200 transition-colors font-medium"
              style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}
            >
              报名
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </header>

        {/* Quote Box - Top Right */}
        <div 
          className="absolute z-40 hidden lg:block"
          style={{
            top: '8vh',
            right: '8vw',
            width: '28vw',
            transform: imagesFadeProgress > 0
              ? `${getImageTransform(0.5).transform} translateY(${-imagesFadeProgress * 100}px)` // 900-1100px时向上移动
              : getImageTransform(0.5).transform, // 引用框，轻微移动
            opacity: 1 - imagesFadeProgress, // 900-1100px时向上消失
            transition: imagesFadeProgress > 0 ? 'transform 0.8s ease, opacity 0.8s ease' : 'transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          }}
        >
          <div className="bg-[#1a1a1a] border border-white/20 rounded p-[1.5vw]">
            <p className="text-white text-[0.9vw] leading-relaxed mb-[0.8vh]" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>
              "我总是做我做不到的事;正因如此,我才能做到。"——毕加索
            </p>
            <a href="#" className="inline-block">
              <svg className="w-[1.2vw] h-[1.2vw] text-white/50 hover:text-white/70 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Image 1: Left Top - Deer (Small, Red Border) */}
        <div 
          className="absolute hidden md:block z-10 cursor-pointer"
          style={{
            left: pageScrollProgress > 0 ? `${6 + pageScrollProgress * 8}vw` : '6vw', // 移动到红框位置
            top: pageScrollProgress > 0 ? `${12 + pageScrollProgress * 35}vh` : '12vh', // 移动到红框位置
            width: '12vw',
            transform: imagesFadeProgress > 0
              ? `${getImageTransform(0.8).transform} translateY(${-imagesFadeProgress * 100}px)` // 900-1100px时向上移动
              : getImageTransform(0.8).transform, // 左侧图片，中等强度
            opacity: imagesFadeProgress > 0 
              ? (1 - imagesFadeProgress) * (imageEffectProgress > 0 ? 0.7 : 1) // 900-1100px时向上消失
              : (imageEffectProgress > 0 ? 1 - imageEffectProgress * 0.3 : 1), // 只在图片效果阶段透明度降到70%
            transition: pageScrollProgress > 0 ? 'left 0.3s ease, top 0.3s ease, transform 0.8s ease, opacity 0.8s ease' : (imageEffectProgress > 0 || imagesFadeProgress > 0 ? 'transform 0.2s ease-out, opacity 0.2s ease-out' : 'transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)'),
          }}
          onClick={() => handleImageClick('/images/pexels-724211268-34685028.jpg')}
        >
          <div className="relative aspect-[3/4] overflow-hidden rounded hover:ring-2 hover:ring-white/50 transition-all">
            <Image
              src="/images/pexels-724211268-34685028.jpg"
              alt="Deer image"
              fill
              className="object-cover"
              sizes="12vw"
            />
            <div className="absolute bottom-3 right-3">
              <svg className="w-4 h-4 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Image 2: Top Center-Left - Black White Portrait (Medium, Red Border) */}
        <div 
          className="absolute hidden md:block z-10 cursor-pointer"
          onClick={() => handleImageClick('/images/pexels-bayfilm9-18567086.jpg')}
          style={{
            left: pageScrollProgress > 0 ? `${32 - pageScrollProgress * 10}vw` : '32vw', // 移动到红框位置
            top: pageScrollProgress > 0 ? `${4 + pageScrollProgress * 40}vh` : '4vh', // 移动到红框位置
            width: '14vw',
            transform: imagesFadeProgress > 0
              ? `${getImageTransform(0.6).transform} translateY(${-imagesFadeProgress * 100}px)` // 900-1100px时向上移动
              : getImageTransform(0.6).transform, // 顶部图片，较小强度
            opacity: imagesFadeProgress > 0 
              ? (1 - imagesFadeProgress) * (imageEffectProgress > 0 ? 0.7 : 1) // 900-1100px时向上消失
              : (imageEffectProgress > 0 ? 1 - imageEffectProgress * 0.3 : 1), // 只在图片效果阶段透明度降到70%
            transition: pageScrollProgress > 0 ? 'left 0.3s ease, top 0.3s ease, transform 0.8s ease, opacity 0.8s ease' : (imageEffectProgress > 0 || imagesFadeProgress > 0 ? 'transform 0.2s ease-out, opacity 0.2s ease-out' : 'transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)'),
          }}
        >
          <div className="relative aspect-[3/4] overflow-hidden rounded hover:ring-2 hover:ring-white/50 transition-all">
            <Image
              src="/images/pexels-bayfilm9-18567086.jpg"
              alt="Portrait"
              fill
              className="object-cover"
              sizes="14vw"
            />
            <div className="absolute bottom-3 right-3">
              <svg className="w-4 h-4 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 19c-.721 0-1.418-.155-2.032-.428l-.961.961c-.293.293-.768.293-1.061 0l-.707-.707c-.293-.293-.293-.768 0-1.061l.961-.961c-.273-.614-.428-1.311-.428-2.032 0-3.859 3.141-7 7-7s7 3.141 7 7-3.141 7-7 7z"/>
              </svg>
            </div>
          </div>
        </div>


        {/* Central Title Area */}
        <div 
          className="absolute text-center z-20"
          style={{
            left: '50%',
            top: '50%',
            transform: imagesFadeProgress > 0
              ? `translate(calc(-50% + ${mousePosition.x * 3}px), calc(-50% + ${mousePosition.y * 3}px - ${imagesFadeProgress * 100}px))` // 900-1100px时向上移动
              : `translate(calc(-50% + ${mousePosition.x * 3}px), calc(-50% + ${mousePosition.y * 3}px))`,
            width: '45vw',
            opacity: 1 - imagesFadeProgress, // 900-1100px时向上消失
            transition: imagesFadeProgress > 0 ? 'transform 0.8s ease, opacity 0.8s ease' : 'transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          }}
        >
          {/* 原始标题 - 第一个文字淡出 */}
          <div
            style={{
              opacity: 1 - firstTextProgress,
              transform: `translateY(${-firstTextProgress * 400}px)`,
              transition: 'opacity 0.3s ease, transform 0.3s ease',
              pointerEvents: firstTextProgress > 0.5 ? 'none' : 'auto',
            }}
          >
            <h1 className="text-[3.5vw] font-light text-white mb-[2vh] leading-[1.1]" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>
              为你的创意世界带来秩序
            </h1>
            
            {/* Two Links Below Title */}
            <div className="flex items-center justify-center gap-[1vw] flex-wrap">
              <a
                href="#"
                className="border border-white/30 rounded px-[1.5vw] py-[0.8vh] text-white/70 hover:text-white hover:border-white/50 transition-all text-[0.9vw]"
                style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}
              >
                向阳而生
              </a>
              <a
                href="#"
                className="bg-white/10 border border-white/30 rounded px-[1.5vw] py-[0.8vh] text-white/90 hover:text-white hover:bg-white/20 transition-all text-[0.9vw]"
                style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}
              >
                逐光而行
              </a>
            </div>
          </div>

          {/* 新文字 - 第二个文字淡入 */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center"
            style={{
              opacity: secondTextProgress, // 第二个文字淡入进度
              transform: `translateY(${(1 - secondTextProgress) * 400}px)`,
              transition: 'opacity 0.3s ease, transform 0.3s ease',
              pointerEvents: secondTextProgress > 0 ? 'auto' : 'none',
            }}
          >
            <h1 className="text-[3.5vw] font-light text-white mb-[2vh] leading-[1.1]" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>
              欢迎来到阿洋的博客
            </h1>
            
            {/* 社交媒体按钮 */}
            <div className="flex items-center justify-center gap-[1vw] flex-wrap mt-[1vh]">
              <a
                href="#"
                className="border border-white/30 rounded px-[1.5vw] py-[0.8vh] text-white/90 hover:text-white hover:border-white/50 transition-all text-[0.9vw]"
                style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}
              >
                抖音
              </a>
              <a
                href="#"
                className="border border-white/30 rounded px-[1.5vw] py-[0.8vh] text-white/90 hover:text-white hover:border-white/50 transition-all text-[0.9vw]"
                style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}
              >
                B站
              </a>
              <a
                href="#"
                className="border border-white/30 rounded px-[1.5vw] py-[0.8vh] text-white/90 hover:text-white hover:border-white/50 transition-all text-[0.9vw]"
                style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}
              >
                小红书
              </a>
            </div>
          </div>
        </div>

        {/* Image 5: Left Bottom - Wheel (Large, Red Border) */}
        <div 
          className="absolute hidden md:block z-10 cursor-pointer"
          onClick={() => handleImageClick('/images/pexels-francogarciafilms-31219748.jpg')}
          style={{
            left: pageScrollProgress > 0 ? `${6 + pageScrollProgress * 10}vw` : '6vw', // 移动到红框位置
            bottom: pageScrollProgress > 0 ? `${8 - pageScrollProgress * 30}vh` : '8vh', // 移动到红框位置
            width: '20vw',
            transform: imagesFadeProgress > 0
              ? `${getImageTransform(1.0).transform} translateY(${-imagesFadeProgress * 100}px)` // 900-1100px时向上移动
              : getImageTransform(1.0).transform, // 左下大图，中等强度
            opacity: imagesFadeProgress > 0 
              ? (1 - imagesFadeProgress) * (imageEffectProgress > 0 ? 0.7 : 1) // 900-1100px时向上消失
              : (imageEffectProgress > 0 ? 1 - imageEffectProgress * 0.3 : 1), // 只在图片效果阶段透明度降到70%
            transition: pageScrollProgress > 0 ? 'left 0.3s ease, bottom 0.3s ease, transform 0.8s ease, opacity 0.8s ease' : (imageEffectProgress > 0 || imagesFadeProgress > 0 ? 'transform 0.8s ease, opacity 0.8s ease' : 'transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)'),
          }}
        >
          <div className="relative aspect-square overflow-hidden rounded hover:ring-2 hover:ring-white/50 transition-all">
            <Image
              src="/images/pexels-francogarciafilms-31219748.jpg"
              alt="Wheel image"
              fill
              className="object-cover"
              sizes="20vw"
            />
            <div className="absolute bottom-3 right-3">
              <svg className="w-4 h-4 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 19c-.721 0-1.418-.155-2.032-.428l-.961.961c-.293.293-.768.293-1.061 0l-.707-.707c-.293-.293-.293-.768 0-1.061l.961-.961c-.273-.614-.428-1.311-.428-2.032 0-3.859 3.141-7 7-7s7 3.141 7 7-3.141 7-7 7z"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Image 6: Bottom Center-Left - Landscape (Medium Horizontal, Red Border) */}
        <div 
          className="absolute hidden md:block z-10 cursor-pointer"
          onClick={() => handleImageClick('/images/pexels-iamllwyd-34303765.jpg')}
          style={{
            left: pageScrollProgress > 0 ? `${36 - pageScrollProgress * 8}vw` : '36vw', // 移动到红框位置
            bottom: pageScrollProgress > 0 ? `${8 - pageScrollProgress * 25}vh` : '8vh', // 移动到红框位置
            width: '12vw',
            transform: imagesFadeProgress > 0
              ? `${getImageTransform(0.7).transform} translateY(${-imagesFadeProgress * 100}px)` // 900-1100px时向上移动
              : getImageTransform(0.7).transform, // 底部中央，较小强度
            opacity: imagesFadeProgress > 0 
              ? (1 - imagesFadeProgress) * (imageEffectProgress > 0 ? 0.7 : 1) // 900-1100px时向上消失
              : (imageEffectProgress > 0 ? 1 - imageEffectProgress * 0.3 : 1), // 只在图片效果阶段透明度降到70%
            transition: pageScrollProgress > 0 ? 'left 0.3s ease, bottom 0.3s ease, transform 0.8s ease, opacity 0.8s ease' : (imageEffectProgress > 0 || imagesFadeProgress > 0 ? 'transform 0.8s ease, opacity 0.8s ease' : 'transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)'),
          }}
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded hover:ring-2 hover:ring-white/50 transition-all">
            <Image
              src="/images/pexels-iamllwyd-34303765.jpg"
              alt="Landscape"
              fill
              className="object-cover"
              sizes="12vw"
            />
            <div className="absolute bottom-3 right-3">
              <svg className="w-4 h-4 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 19c-.721 0-1.418-.155-2.032-.428l-.961.961c-.293.293-.768.293-1.061 0l-.707-.707c-.293-.293-.293-.768 0-1.061l.961-.961c-.273-.614-.428-1.311-.428-2.032 0-3.859 3.141-7 7-7s7 3.141 7 7-3.141 7-7 7z"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Image 7: Bottom Center-Right - Dandelion (Medium Vertical, Red Border) */}
        <div 
          className="absolute hidden md:block z-10 cursor-pointer"
          onClick={() => handleImageClick('/images/pexels-jay-soundo-2148060180-34623110.jpg')}
          style={{
            left: pageScrollProgress > 0 ? `${52 - pageScrollProgress * 6}vw` : '52vw', // 移动到红框位置
            bottom: pageScrollProgress > 0 ? `${8 - pageScrollProgress * 20}vh` : '8vh', // 移动到红框位置
            width: '14vw',
            transform: imagesFadeProgress > 0
              ? `${getImageTransform(0.9).transform} translateY(${-imagesFadeProgress * 100}px)` // 900-1100px时向上移动
              : getImageTransform(0.9).transform, // 底部右侧，中等强度
            opacity: imagesFadeProgress > 0 
              ? (1 - imagesFadeProgress) * (imageEffectProgress > 0 ? 0.7 : 1) // 900-1100px时向上消失
              : (imageEffectProgress > 0 ? 1 - imageEffectProgress * 0.3 : 1), // 只在图片效果阶段透明度降到70%
            transition: pageScrollProgress > 0 ? 'left 0.3s ease, bottom 0.3s ease, transform 0.8s ease, opacity 0.8s ease' : (imageEffectProgress > 0 || imagesFadeProgress > 0 ? 'transform 0.8s ease, opacity 0.8s ease' : 'transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)'),
          }}
        >
          <div className="relative aspect-[3/4] overflow-hidden rounded hover:ring-2 hover:ring-white/50 transition-all">
            <Image
              src="/images/pexels-jay-soundo-2148060180-34623110.jpg"
              alt="Dandelion"
              fill
              className="object-cover"
              sizes="14vw"
            />
            <div className="absolute bottom-3 right-3">
              <svg className="w-4 h-4 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Image 8: Right Bottom - Additional (Partial, Red Border) */}
        <div 
          className="absolute hidden lg:block z-10 cursor-pointer"
          onClick={() => handleImageClick('/images/pexels-joao-aldeia-1232168247-22775998.jpg')}
          style={{
            right: pageScrollProgress > 0 ? `${4 - pageScrollProgress * 1}vw` : '4vw', // 移动到红框位置
            bottom: pageScrollProgress > 0 ? `${8 - pageScrollProgress * 15}vh` : '8vh', // 移动到红框位置
            width: '12vw',
            transform: imagesFadeProgress > 0
              ? `${getImageTransform(1.1).transform} translateY(${-imagesFadeProgress * 100}px)` // 900-1100px时向上移动
              : getImageTransform(1.1).transform, // 右下图片，较强强度
            opacity: imagesFadeProgress > 0 
              ? (1 - imagesFadeProgress) * (imageEffectProgress > 0 ? 0.7 : 1) // 900-1100px时向上消失
              : (imageEffectProgress > 0 ? 1 - imageEffectProgress * 0.3 : 1), // 只在图片效果阶段透明度降到70%
            transition: pageScrollProgress > 0 ? 'right 0.3s ease, bottom 0.3s ease, transform 0.8s ease, opacity 0.8s ease' : (imageEffectProgress > 0 || imagesFadeProgress > 0 ? 'transform 0.2s ease-out, opacity 0.2s ease-out' : 'transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)'),
          }}
        >
          <div className="relative aspect-[3/4] overflow-hidden rounded hover:ring-2 hover:ring-white/50 transition-all">
            <Image
              src="/images/pexels-joao-aldeia-1232168247-22775998.jpg"
              alt="Additional image"
              fill
              className="object-cover"
              sizes="12vw"
            />
          </div>
        </div>

        {/* Mobile View */}
        <div className="hidden px-6 pt-32 pb-20">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-5xl font-light text-white mb-6 leading-tight" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>
              为你的创意世界带来秩序
            </h1>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <a href="#" className="border border-white/30 rounded px-5 py-2 text-white/70 text-sm" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>
                拯救一个家
              </a>
              <a href="#" className="bg-white/10 border border-white/30 rounded px-5 py-2 text-white/90 text-sm" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>
                链接
              </a>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] bg-gradient-to-br from-green-100 to-green-300 rounded"></div>
            <div className="aspect-[3/4] bg-gradient-to-br from-gray-200 to-gray-400 rounded"></div>
            <div className="aspect-[3/4] bg-gradient-to-br from-gray-800 to-black rounded"></div>
            <div className="aspect-[3/4] bg-gradient-to-br from-purple-900 to-black rounded"></div>
          </div>
        </div>
        </div>
      </div>

      {/* Image 3: Right Middle - Gray Portrait (独立固定定位，保持可见) */}
      <div 
        ref={fixedImageRef}
        className="fixed hidden md:block z-30 cursor-pointer"
        onClick={() => handleImageClick('/images/pexels-bayfilm9-18567381.jpg')}
        style={{
          right: pageScrollProgress > 0 ? 'auto' : `${8 - pageScrollProgress * 2}vw`,
          top: pageScrollProgress > 0 ? 'auto' : `${28 + pageScrollProgress * 25}vh`,
          width: '15vw',
          // 初始状态 transform 由 imageEffectProgress 控制，滚动开始后由 handleScroll 接管
          transform: pageScrollProgress > 0 ? undefined : `${getImageTransform(1.2).transform} scale(${imageEffectProgress > 0 ? 1 + imageEffectProgress * 0.4 : 1})`,
          // Opacity 由 handleScroll 控制，但在滚动前保持 1
          opacity: 1,
          transition: pageScrollProgress > 0 ? 'none' : (imageEffectProgress > 0 ? 'transform 0.2s ease-out, opacity 0.2s ease-out' : 'transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)'),
        }}
      >
        <div className="relative aspect-[3/4] overflow-hidden rounded hover:ring-2 hover:ring-white/50 transition-all">
          <Image
            src="/images/pexels-bayfilm9-18567381.jpg"
            alt="Portrait"
            fill
            className="object-cover"
            sizes="18vw"
          />
          <div className="absolute bottom-3 right-3">
            <svg className="w-4 h-4 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </div>
        </div>
      </div>

      {/* 第二个滚动区域 - 普通文档流布局，随原生滚动进入 */}
      <div 
        className="relative w-full bg-[#0a0a0a] z-20"
        style={{ 
          minHeight: 'auto',
          paddingBottom: '5vh',
        }}
      >
        <div className="container mx-auto px-[5vw] py-[15vh]">
          
          <div className="flex flex-col md:flex-row gap-[5vw]">
            {/* 左侧专栏：文字介绍 (Sticky) */}
            <div className="w-full md:w-[35%] relative">
              <div className="sticky top-[20vh] flex flex-col items-start">
                <h2 
                  className="text-[4.5vw] font-serif leading-[1.1] text-white/90 mb-[4vh]" 
                  style={{ fontFamily: '"Times New Roman", Times, serif' }}
                >
                  Resurface your<br/>elements instantly
                </h2>
                
                <p className="text-[1.2vw] text-white/60 leading-relaxed mb-[6vh] max-w-[28vw] font-light">
                  Find anything in your library with ease. Your Cosmos is an intelligent sanctuary of information, ready to be searched and resurfaced.
                </p>

                {/* 装饰性元素或 CTA */}
                <div className="flex items-center gap-4 text-white/40 text-[0.9vw] uppercase tracking-widest">
                  <span>Scroll to explore</span>
                  <div className="h-[1px] w-12 bg-white/20"></div>
                </div>
              </div>
            </div>

            {/* 右侧专栏：错落图片网格 (Masonry Style) */}
            <div className="w-full md:w-[65%] relative" style={{ minHeight: '60vh' }}>
              
              {/* Image 1: 右上大图 (Transition Target) */}
              <div 
                ref={gridSlot1Ref}
                className="absolute top-0 right-0 w-[55%] aspect-[3/4] overflow-hidden rounded-sm group cursor-pointer shadow-2xl"
                style={{
                  opacity: pageScrollProgress > 0.95 ? 1 : 0,
                }}
              >
                <Image
                  src="/images/pexels-bayfilm9-18567381.jpg"
                  alt="Archive image 1"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-90 group-hover:brightness-100"
                  sizes="35vw"
                />
              </div>

              {/* Image 2: 左侧中图 - Issey Miyake Style */}
              <div 
                className="absolute top-[22%] left-0 w-[38%] aspect-[3/4] overflow-hidden rounded-sm group cursor-pointer"
                style={{
                  opacity: pageScrollProgress > 0.85 ? 1 : 0,
                  transform: pageScrollProgress > 0.85 ? 'translateY(0)' : 'translateY(80px)',
                  transition: 'opacity 1s ease 0.2s, transform 1s ease 0.2s'
                }}
              >
                <Image
                  src="/images/pexels-leylahasanle-34666228.jpg"
                  alt="Archive image 2"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="25vw"
                />
                <div className="absolute bottom-4 left-4 text-black bg-white/90 px-2 py-1 text-xs font-bold uppercase tracking-tighter">
                  ISSEY MIYAKE
                </div>
              </div>

              {/* Central Search Bar Component - 模拟图中的搜索框 */}
              <div 
                className="absolute top-[65%] left-[10%] w-[50%] z-20"
                style={{
                  opacity: pageScrollProgress > 0.9 ? 1 : 0,
                  transform: pageScrollProgress > 0.9 ? 'translateY(0)' : 'translateY(60px)',
                  transition: 'opacity 1s ease 0.3s, transform 1s ease 0.3s'
                }}
              >
                <div className="bg-[#1f1f1f] rounded-xl p-4 flex items-center justify-between border border-white/5 shadow-2xl">
                  <div className="flex items-center gap-3 text-white/50">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <span className="text-sm font-light">issey miyake</span>
                  </div>
                  <div className="w-6 h-6 rounded bg-[#333] flex items-center justify-center text-white/30 text-xs">/</div>
                </div>
              </div>


            </div>
          </div>

          {/* 下方空白或其他内容 - 已移除以减少留白 */}
          {/* <div className="h-[20vh]"></div> */}

          {/* 发现部分 - 更多集合 */}
          <div id="discover" className="mt-[15vh]">
            <div className="text-center mb-[8vh]">
              <h2 className="text-[4vw] font-light text-white mb-[2vh]" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>
                我的文章
              </h2>
              <p className="text-[1.2vw] text-white/70" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>
                探索精心策展的视觉集合
              </p>
            </div>

            {/* Collections */}
            <div className="space-y-[5vh]">
              {/* Visual Stories */}
              <div className="bg-[#1a1a1a] rounded-[2vw] p-[4vw] max-w-[90vw] mx-auto">
                <div className="text-center mb-[3vh]">
                  <h3 className="text-[2.5vw] font-light text-white mb-[1vh]" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>
                    AYang
                  </h3>
                  <p className="text-[1vw] text-white/70 mb-[2vh]" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>
                    1.2K Followers · By @visualist
                  </p>
                </div>
                <div className="flex flex-col items-center mb-[4vh]">
                  <div className="w-[8vw] h-[8vw] rounded-full overflow-hidden mb-[2vh] border-2 border-white/20">
                    <Image
                      src="/images/pexels-bayfilm9-18567086.jpg"
                      alt="@visualist profile"
                      width={200}
                      height={200}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <button className="bg-white text-black px-[2vw] py-[1vh] rounded text-[1vw] hover:bg-gray-200 transition-colors font-medium" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>
                    Follow
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[2vw]">
                  {articles.map((article, index) => (
                    <div key={index} className="group cursor-pointer" onClick={() => handleImageClick(article)}>
                      <div className="aspect-[3/4] relative overflow-hidden rounded mb-4">
                        <Image
                          src={article.image}
                          alt={article.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 22vw"
                        />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <h4 className="text-white text-lg font-medium group-hover:text-blue-400 transition-colors" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>
                            {article.title}
                          </h4>
                          <span className="text-white/40 text-xs font-mono">{article.date}</span>
                        </div>
                        <p className="text-white/60 text-sm line-clamp-2" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>
                          {article.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Nature Collection */}
              <div className="bg-[#1a1a1a] rounded-[2vw] p-[4vw] max-w-[90vw] mx-auto">
                <div className="text-center mb-[3vh]">
                  <h3 className="text-[2.5vw] font-light text-white mb-[1vh]" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>
                    Nature Collection
                  </h3>
                  <p className="text-[1vw] text-white/70 mb-[2vh]" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>
                    890 Followers · By @naturelover
                    <svg className="w-[1vw] h-[1vw] inline-block ml-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </p>
                </div>
                <div className="flex flex-col items-center mb-[4vh]">
                  <div className="w-[8vw] h-[8vw] rounded-full overflow-hidden mb-[2vh] border-2 border-white/20">
                    <Image
                      src="/images/pexels-724211268-34685028.jpg"
                      alt="@naturelover profile"
                      width={200}
                      height={200}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <button className="bg-white text-black px-[2vw] py-[1vh] rounded text-[1vw] hover:bg-gray-200 transition-colors font-medium" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>
                    Follow
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[2vw]">
                  {natureArticles.map((article, index) => (
                    <div key={index} className="group cursor-pointer" onClick={() => handleImageClick(article)}>
                      <div className="aspect-[3/4] relative overflow-hidden rounded mb-4">
                        <Image
                          src={article.image}
                          alt={article.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 22vw"
                        />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <h4 className="text-white text-lg font-medium group-hover:text-green-400 transition-colors" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>
                            {article.title}
                          </h4>
                          <span className="text-white/40 text-xs font-mono">{article.date}</span>
                        </div>
                        <p className="text-white/60 text-sm line-clamp-2" style={{ fontFamily: 'SimSun, STSong, 宋体, serif' }}>
                          {article.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Moon Icon - Bottom Left */}
      <button
        onClick={() => setIsDark(!isDark)}
        className="fixed bottom-6 left-6 z-50 w-10 h-10 flex items-center justify-center text-white/50 hover:text-white/70 transition-colors"
        aria-label="切换主题"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
          />
        </svg>
      </button>
    </main>
  )
}
