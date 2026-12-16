type FooterProps = { text: string };

export default function Footer({ text }: FooterProps) {
    return (
        <footer className="border-t border-gray-300 px-4 py-4 sm:px-6">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <p className="text-sm text-gray-600">{text}</p>

            </div>
        </footer>
    );
}