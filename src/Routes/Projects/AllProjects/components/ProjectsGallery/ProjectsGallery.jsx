import * as React from 'react';
import MediaCard from '../MediaCard/MediaCard.jsx';
import './ProjectsGallery.css';
import projects from './projects.json';

function ProjectsGallery() {

    return (
        <div className="projectsGallery">
            {projects.map((project) => {
                // Ensure you're passing the technologies array to MediaCard
                return (
                    <MediaCard
                        key={project.id}
                        title={project.title}
                        description={project.description}
                        image={project.image}
                        websiteUrl={project.websiteUrl}
                        githubUrl={project.githubUrl}
                        technologies={project.technologies} // Pass this prop to MediaCard
                    />
                );
            })}
        </div>
    );
}

export default ProjectsGallery;
