import { Router, Request, Response } from "express";
import { container } from "../containers/container";
import { TaskController } from "../controllers/TaskController";
import { TaskValidationMiddleware } from "../middlewares/TaskValidationMiddleware";
import { TaskIdParamDto } from "../dtos/TaskIdParamDto";
import { CreateTaskDto } from "../dtos/CreateTaskDto";
import { UpdateTaskDto } from "../dtos/UpdateTaskDto";

export function createTaskRoutes(): Router {
  const router = Router();

  const taskController = container.resolve(TaskController);
  const taskValidationMiddleware = container.resolve(TaskValidationMiddleware);

  router.get("/", async (req: Request, res: Response) => {
    await taskController.getTasks(req, res);
  });

  router.get(
    "/:id",
    taskValidationMiddleware.validateTaskId.bind(taskValidationMiddleware),
    async (req: Request, res: Response) => {
      const taskIdParam = res.locals.params as TaskIdParamDto;
      await taskController.getTaskById(req, res, taskIdParam);
    },
  );

  router.post(
    "/",
    taskValidationMiddleware.validateCreateTask.bind(taskValidationMiddleware),
    async (req: Request, res: Response) => {
      const createTaskDto = res.locals.params as CreateTaskDto;
      await taskController.createTask(req, res, createTaskDto);
    },
  );

  router.put(
    "/:id",
    taskValidationMiddleware.validateUpdateTask.bind(taskValidationMiddleware),
    async (req: Request, res: Response) => {
      const updateTaskDto = res.locals.params as UpdateTaskDto;
      await taskController.updateTask(req, res, updateTaskDto);
    },
  );

  router.delete(
    "/:id",
    taskValidationMiddleware.validateTaskId.bind(taskValidationMiddleware),
    async (req: Request, res: Response) => {
      const taskIdParam = res.locals.params as TaskIdParamDto;
      await taskController.deleteTask(req, res, taskIdParam);
    },
  );

  return router;
}
