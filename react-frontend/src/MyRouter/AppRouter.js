import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { connect } from 'react-redux';
import ProtectedRoute from './ProtectedRoute';

import SingleLeaveTypesPage from "../components/app_components/LeaveTypesPage/SingleLeaveTypesPage";
import LeaveTypeProjectLayoutPage from "../components/app_components/LeaveTypesPage/LeaveTypeProjectLayoutPage";
import SingleLeaveApplicationsPage from "../components/app_components/LeaveApplicationsPage/SingleLeaveApplicationsPage";
import LeaveApplicationProjectLayoutPage from "../components/app_components/LeaveApplicationsPage/LeaveApplicationProjectLayoutPage";
import SingleWorkdaysPage from "../components/app_components/WorkdaysPage/SingleWorkdaysPage";
import WorkdayProjectLayoutPage from "../components/app_components/WorkdaysPage/WorkdayProjectLayoutPage";
import SingleSprintsPage from "../components/app_components/SprintsPage/SingleSprintsPage";
import SprintProjectLayoutPage from "../components/app_components/SprintsPage/SprintProjectLayoutPage";
import SingleTasksPage from "../components/app_components/TasksPage/SingleTasksPage";
import TaskProjectLayoutPage from "../components/app_components/TasksPage/TaskProjectLayoutPage";
//  ~cb-add-import~

const AppRouter = () => {
    return (
        <Routes>
            {/* ~cb-add-unprotected-route~ */}
<Route path="/leaveTypes/:singleLeaveTypesId" exact element={<SingleLeaveTypesPage />} />
<Route path="/leaveTypes" exact element={<LeaveTypeProjectLayoutPage />} />
<Route path="/leaveApplications/:singleLeaveApplicationsId" exact element={<SingleLeaveApplicationsPage />} />
<Route path="/leaveApplications" exact element={<LeaveApplicationProjectLayoutPage />} />
<Route path="/workdays/:singleWorkdaysId" exact element={<SingleWorkdaysPage />} />
<Route path="/workdays" exact element={<WorkdayProjectLayoutPage />} />
<Route path="/sprints/:singleSprintsId" exact element={<SingleSprintsPage />} />
<Route path="/sprints" exact element={<SprintProjectLayoutPage />} />
<Route path="/tasks/:singleTasksId" exact element={<SingleTasksPage />} />
<Route path="/tasks" exact element={<TaskProjectLayoutPage />} />
            <Route element={<ProtectedRoute redirectPath={'/login'} />}>{/* ~cb-add-protected-route~ */}</Route>
        </Routes>
    );
};

const mapState = (state) => {
    const { isLoggedIn } = state.auth;
    return { isLoggedIn };
};
const mapDispatch = (dispatch) => ({
    alert: (data) => dispatch.toast.alert(data)
});

export default connect(mapState, mapDispatch)(AppRouter);
