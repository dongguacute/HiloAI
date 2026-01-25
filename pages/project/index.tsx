import dynamic from 'next/dynamic';
import { HashRouter, Routes, Route, useParams } from 'react-router-dom';
import ProjectDetailScreen from '../../components/screens/ProjectDetailScreen';

const ProjectDetailWithParams = () => {
    return <ProjectDetailScreen />;
};

function ProjectRouter() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/:id" element={<ProjectDetailWithParams />} />
      </Routes>
    </HashRouter>
  );
}

const ProjectPage = dynamic(() => Promise.resolve(ProjectRouter), { ssr: false });

export default ProjectPage;
