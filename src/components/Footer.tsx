import { HardHat, Github, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-surface border-t border-white/10 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="p-2 bg-primary rounded-sm text-black">
                                <HardHat size={24} strokeWidth={2.5} />
                            </div>
                            <span className="font-heading font-bold text-xl uppercase tracking-wider">
                                Construct<span className="text-primary">.io</span>
                            </span>
                        </div>
                        <p className="font-body text-gray-400 max-w-sm mb-6">
                            Building robust digital experiences with code and creativity. Dedicated to structural integrity and aesthetic precision.
                        </p>
                        <div className="flex gap-4">
                            <SocialLink icon={<Github size={20} />} href="#" />
                            <SocialLink icon={<Linkedin size={20} />} href="#" />
                            <SocialLink icon={<Twitter size={20} />} href="#" />
                        </div>
                    </div>

                    <div>
                        <h4 className="font-heading font-bold text-white uppercase tracking-wider mb-6">Sitemap</h4>
                        <ul className="space-y-3 font-mono text-sm text-gray-400">
                            <li><a href="#" className="hover:text-primary transition-colors">Home</a></li>
                            <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
                            <li><a href="#projects" className="hover:text-primary transition-colors">Projects</a></li>
                            <li><a href="#about" className="hover:text-primary transition-colors">About</a></li>
                            <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-heading font-bold text-white uppercase tracking-wider mb-6">Contact</h4>
                        <ul className="space-y-3 font-mono text-sm text-gray-400">
                            <li>san francisco, ca</li>
                            <li>hello@construct.io</li>
                            <li>+1 (555) 123-4567</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="font-mono text-xs text-gray-500 uppercase">
                        © {new Date().getFullYear()} Construct.io. All rights reserved.
                    </p>
                    <p className="font-mono text-xs text-gray-500 uppercase">
                        Safety First. Code Second.
                    </p>
                </div>
            </div>
        </footer>
    );
}

function SocialLink({ icon, href }: { icon: React.ReactNode; href: string }) {
    return (
        <a
            href={href}
            className="size-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-black hover:border-primary transition-all duration-300"
        >
            {icon}
        </a>
    );
}
