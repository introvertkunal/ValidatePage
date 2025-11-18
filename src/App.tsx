import './App.css';
import LeftNav from './components/LeftNav';
import HierarchyHeader from './components/HierarchyHeader';
import downArrow from './assets/down-arrow.png';
import HierarchyMainList from './components/HierarchyMainList';
import OverviewHeader from './components/OverviewHeader';
import OverviewMain from './components/OverviewMain';
import ErrorPage from './components/ErrorPage';
import { useState, useEffect} from 'react';
import TemplateInstanceMapper from './components/TemplateInstanceMapper';
import { Route, Routes } from 'react-router-dom';
import { fetchHierarchy } from './services/api';
import Smile from './components/Smile';
import ValidationPage from './components/ValidationPage';

interface Parameters {
  'instrumentName': string;
  'instrumentType': string;
  'ioType': string;
  'dataType': string;
   parent: string;
}

interface Status {
  status?: string;
}

const App: React.FC = () => {
  const [selectedInstrument, setSelectedInstrument] = useState<Parameters | null>(null);
  const [status, setStatus] = useState<Status | undefined>(undefined);
  const [hierarchy, setHierarchy] = useState([]);

  useEffect(() => {
      const GetHierarchy = async () => {
        try {
          const data = await fetchHierarchy();
          setHierarchy(data);
        } catch (error) {
          console.error("Error fetching hierarchy:", error);
        }
      };
  
      GetHierarchy();
    }, []);

  const handleSelectInstrument = (parameters: Parameters | null, status: Status | undefined) => {
    setSelectedInstrument(parameters);
    setStatus(status);
  };

  return (
    <Routes>
    <Route path='/' element={ 
    <div className="app">
      <LeftNav />
      <div className="main-wrapper">
        <div className="header-row">
          <h6 className="text-header">Brewery / Packaging</h6>
          <span className="static-btn">
            <span className="x-icon">&times;</span>
            <span>Main</span>
            <span className="arrow">
              <img src={downArrow} />
            </span>
          </span>
        </div>
        <div className="main-container">
          <div className="hierarchy-container">
            <HierarchyHeader />
            <HierarchyMainList onSelectInstrument={handleSelectInstrument} data={hierarchy}/>
          </div>
          <div className="detail-container">
            <OverviewHeader data={hierarchy}/>
            <OverviewMain selectedInstrument={selectedInstrument} status={status} data={hierarchy} />
          </div>
        </div>
      </div> 
    </div>
    }
    />
    <Route path='/hmi' element={<TemplateInstanceMapper/>}/>
    <Route path='/smile' element={<Smile/>}/>
    <Route path='/validatepage' element={<ValidationPage/>}/>
    <Route path='*' element={<ErrorPage/>} />
    </Routes>
  );
};

export default App;
