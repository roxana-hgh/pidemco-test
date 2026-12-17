type FooterProps = { text: string };

export default function Footer({ text }: FooterProps) {
    return (
        <footer className="border-t border-gray-200 px-4 py-2 sm:px-6">
            <div className="max-w-7xl mx-auto flex items-center justify-end">
                <p className="text-xs text-gray-500">{text}</p>
            </div>
        </footer>
    );
}