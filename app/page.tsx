import Image from "next/image";

export default function Home() {
    return (
        <main className="min-h-screen bg-gray-950 flex items-center justify-center p-6">
            <div className="relative bg-gray-900 border border-white/10 rounded-2xl p-8 w-full max-w-sm overflow-hidden">
                
                <span className="absolute -right-3 -top-6 text-[160px] font-semibold text-white/5 leading-none select-none pointer-events-none">
          K
        </span>
                
                <p className="text-xs tracking-widest uppercase text-gray-500 mb-6">
                    Student Profile
                </p>
                
                <div className="flex justify-center mb-4">
                    <Image
                        src="/Artie_bucco.png"
                        width={120}
                        height={120}
                        alt="Artie"
                        className="rounded-full object-cover border-2 border-white/10"
                    />  
                </div>

                <h1 className="text-xl font-semibold text-white text-center">KhamNongDhen</h1>
                <p className="text-sm text-gray-400 mt-0.5 mb-6 text-center">
                    Computer Information Systems · JohnKKU
                </p>

                <div className="border-t border-white/10 pt-5 space-y-5">
                    {[
                        { label: "Student ID", value: "1481-5643-423" },
                        { label: "Phone",      value: "321456" },
                    ].map(({ label, value }) => (
                        <div key={label} className="flex justify-between items-center">
                            <span className="text-base text-gray-500">{label}</span>
                            <span className="text-lg text-white font-medium">{value}</span>
                        </div>
                    ))}

                    <div className="flex justify-between items-center">
                        <span className="text-base text-gray-500">Zodiac</span>
                        <span className="text-base bg-white/5 border border-white/10 text-gray-300 rounded-full px-4 py-1.5">
              SonStar
            </span>
                    </div>
                </div>

            </div>
        </main>
    );
}