"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = App;
const react_router_dom_1 = require("react-router-dom");
const Home_1 = __importDefault(require("./pages/Home"));
const About_1 = __importDefault(require("./pages/About"));
const Meetings_1 = __importDefault(require("./pages/Meetings"));
const AddMeeting_1 = __importDefault(require("./pages/AddMeeting"));
const EditMeeting_1 = __importDefault(require("./pages/EditMeeting"));
function App() {
    return (<react_router_dom_1.BrowserRouter>
      <nav>
        <react_router_dom_1.Link to="/">Home</react_router_dom_1.Link>
        <react_router_dom_1.Link to="/about">About</react_router_dom_1.Link>
        <react_router_dom_1.Link to="/meetings">Meetings</react_router_dom_1.Link>
        <react_router_dom_1.Link to="/add-meeting">Add Meeting</react_router_dom_1.Link>
      </nav>
      <react_router_dom_1.Routes>
        <react_router_dom_1.Route path="/" element={<Home_1.default />}/>
        <react_router_dom_1.Route path="/about" element={<About_1.default />}/>
        <react_router_dom_1.Route path="/meetings" element={<Meetings_1.default />}/>
        <react_router_dom_1.Route path="/add-meeting" element={<AddMeeting_1.default />}/>
        <react_router_dom_1.Route path="/edit-meeting/:id" element={<EditMeeting_1.default />}/>
      </react_router_dom_1.Routes>
    </react_router_dom_1.BrowserRouter>);
}
//# sourceMappingURL=App.js.map