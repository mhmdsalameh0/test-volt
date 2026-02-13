
import Layout from "@/components/layout/Layout"
import Link from "next/link"
import { projects } from "@/components/data/projects"
export default function Project() {

    const featuredProjects = projects.filter((project) => project.featured)

    return (
        <>

            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Project">
                <section className="project-section section-padding fix">
                    <div className="container">
                        <div className="row g-4">
                            {featuredProjects.map((project, index) => (
                                <div
                                    className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp"
                                    data-wow-delay={index % 3 === 0 ? ".3s" : index % 3 === 1 ? ".5s" : ".7s"}
                                    key={project.slug}
                                >
                                    <div className="project-items">
                                        <div className="project-image">
                                            <img src={project.image} alt="project-img" />
                                            <div className="project-content">
                                                <p>{project.category}</p>
                                                <h4>
                                                    <Link href={`/project/${project.slug}`}>{project.title}</Link>
                                                </h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

            </Layout>
        </>
    )
}
