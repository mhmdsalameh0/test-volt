import Link from "next/link"

export default function OnePageNav() {
    return (
        <>
            <ul>
                <li className="active">
                    <Link href="/">Home</Link>
                </li>
                <li>
                    <Link href="/about">About</Link>
                </li>
                <li>
                    <Link href="/service">Services</Link>
                </li>
                <li>
                    <Link href="/project">Project</Link>
                </li>
                <li>
                    <Link href="/news">Blog</Link>
                </li>
                <li>
                    <Link href="/contact">Contact</Link>
                </li>
            </ul>

        </>
    )
}
