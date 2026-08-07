import { Router } from "express";
import {
    addMembersToProject,
    createProject,
    deleteMember,
    deleteProject,
    getProjectById,
    getProjectMembers,
    getProjects,
    updateMemberRole,
    updateProject
} from "../controllers/project.controllers.js";
import {
    validate
} from "../middlewares/validator.middleware.js";
import {
    createProjectValidator,
    addMemberToProject
} from "../validators/index.js";
import {
    verifyJWT,
    validateProjectPermission
} from "../middlewares/auth.middleware.js";
import { AvailableUserRoles, userRoleEnum } from "../utils/constants.js";

const router = Router();

router.use(verifyJWT);

router
    .route("/")
    .get(getProjects)
    .post(createProjectValidator(), validate, createProject);

router
    .route("/:projectId")
    .get(validateProjectPermission(AvailableUserRoles), getProjectById)
    .put(
        validateProjectPermission([userRoleEnum.ADMIN]),
        createProjectValidator(),
        validate,
        updateProject
    )
    .delete(
        validateProjectPermission([userRoleEnum.ADMIN]),
        deleteProject)

router
    .route("/:projectId/members")
    .get(getProjectMembers)
    .post(
        validateProjectPermission([userRoleEnum.ADMIN]),
        addMemberProjectValidator(),
        validate,
        addMembersToProject
    )

router
    .route("/:projectId/members/:userId")
    .put(
        validateProjectPermission([userRoleEnum.ADMIN]),
        updateMemberRole)
    .delete(
        validateProjectPermission([userRoleEnum.ADMIN]),
        deleteMember
    )

export default router;