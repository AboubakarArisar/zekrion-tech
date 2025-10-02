export default function SiteHeader() {
  return (
    <header className='sticky top-0 z-40 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60'>
      <div className='mx-auto max-w-6xl px-6 h-16 flex items-center justify-between'>
        <div className='flex items-center gap-2'>
                  <a href='/' className='w-10 h-10'>
                  <img src="https://res.cloudinary.com/dnpxugbk9/image/upload/v1759434259/zekrion_logo_mluaaf.png" alt="Logo" />
                  </a>
        </div>
        <nav className='hidden md:flex items-center gap-6 text-sm text-muted-foreground font-semibold'>
          <a href='/' className='hover:text-foreground'>Home</a>
          <a href='/studio' className='hover:text-foreground'>Studio</a>
          <a href='/showcase' className='hover:text-foreground'>Showcase</a>
          <a href='/pricing' className='hover:text-foreground'>Pricing</a>
          <a href='/team' className='hover:text-foreground'>Team</a>
          <a href='/testimonials' className='hover:text-foreground'>Testimonials</a>
        </nav>
        <button  className='inline-flex items-center rounded-full cursor-pointer bg-emerald-500 text-white px-4 py-2 text-sm font-semibold hover:bg-emerald-600 transition'>Book a call</button>
      </div>
    </header>
  );
} 