import Layout from "@/components/layout/Layout"
import { defaultProjectDetails, getProjectBySlug, projects } from "@/components/data/projects"
import { notFound } from "next/navigation"

export function generateStaticParams() {
    return projects.map((project) => ({ slug: project.slug }))
}

export default function ProjectDetails({ params }) {
    const project = getProjectBySlug(params.slug)
    if (!project) {
        notFound()
    }

    const details = {
        ...defaultProjectDetails,
        ...project,
        detailsImage: project.detailsImage || project.image || defaultProjectDetails.detailsImage,
        info: {
            ...defaultProjectDetails.info,
            ...(project.info || {}),
        },
    }

    const currentIndex = projects.findIndex((item) => item.slug === project.slug)
    const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length]
    const nextProject = projects[(currentIndex + 1) % projects.length]

    return (
        <>
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle={project.title}>
                <section className="Project-details-section fix section-padding">
                    <div className="container">
                        <div className="project-details-wrapper">
                            <div className="row">
                                <div className="col-lg-12">
                                    <div className="project-details-items">
                                        <div className="details-image">
                                            <img src={details.detailsImage} alt="img" />
                                        </div>
                                        <div className="row g-4 justify-content-between">
                                            <div className="col-lg-7">
                                                <div className="details-content">
                                                    <h3>{details.title}</h3>
                                                    <p>{details.summary}</p>
                                                </div>
                                            </div>
                                            <div className="col-lg-4">
                                                <div className="project-catagory">
                                                    <h3>Project Info: </h3>
                                                    <ul>
                                                        <li>
                                                            Client:
                                                            <span>{details.info.client}</span>
                                                        </li>
                                                        <li>
                                                            Category:
                                                            <span>{details.info.category}</span>
                                                        </li>
                                                        <li>
                                                            Location:
                                                            <span>{details.info.location}</span>
                                                        </li>
                                                        <li>
                                                            Share:
                                                            <span>
                                                                <i className="fa-brands fa-facebook-f me-3" />
                                                                <i className="fa-brands fa-instagram me-3" />
                                                                <i className="fa-brands fa-linkedin-in" />
                                                            </span>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="details-content pt-3">
                                            <h3>{details.challengeTitle}</h3>
                                            <p>{details.challenge}</p>
                                        </div>
                                        <div className="row g-4">
                                            {details.highlights.map((item) => (
                                                <div className="col-lg-3 col-md-6" key={item}>
                                                    <ul className="list">
                                                        <li>
                                                            <i className="fa-regular fa-circle-check" />
                                                            {item}
                                                        </li>
                                                    </ul>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="details-content">
                                            <h3>{details.resultTitle}</h3>
                                            <p>{details.result}</p>
                                        </div>
                                        <div className="row g-4">
                                            {details.gallery.map((src) => (
                                                <div className="col-lg-6 col-md-6" key={src}>
                                                    <div className="thumb">
                                                        <img src={src} alt="img" />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="preview-area">
                                        <div className="preview-item">
                                            <img src={prevProject.image} alt="img" />
                                            <div className="content">
                                                <h3>Preview</h3>
                                                <p>{prevProject.title}</p>
                                            </div>
                                        </div>
                                        <div className="preview-item">
                                            <div className="content text-right">
                                                <h3>Next</h3>
                                                <p>{nextProject.title}</p>
                                            </div>
                                            <img src={nextProject.image} alt="img" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </Layout>
        </>
    )
}
