import { Router, Request, Response } from 'express';
import { getUsers, getUserById, addUser, updateUser, deleteUser } from '../data/users';
import { tokenAuth } from '../middleware/tokenMiddleware';

const router = Router();

// Apply tokenAuth for non-GET methods
router.use(tokenAuth);

router.get('/', (req: Request, res: Response) => {
    res.json(getUsers());
});

router.get('/:id', (req: Request, res: Response) => {
    const user = getUserById(req.params.id as string);
    if (!user) {
        res.status(404).json({ message: 'Usuario no encontrado' });
        return;
    }
    res.json(user);
});

router.post('/', (req: Request, res: Response) => {
    const { name, email, password, birthdate } = req.body;

    if (!name || !email || !password || !birthdate) {
        res.status(400).json({ message: 'El nombre, email, contraseña y fecha de nacimiento son requeridos' });
        return;
    }

    const newUser = addUser(name, email, password, birthdate);
    res.status(201).json(newUser);
});

router.put('/:id', (req: Request, res: Response) => {
    const { name, email, password, birthdate } = req.body;
    const user = updateUser(req.params.id as string, name, email, password, birthdate);

    if (!user) {
        res.status(404).json({ message: 'Usuario no encontrado' });
        return;
    }

    res.json(user);
});

router.delete('/:id', (req: Request, res: Response) => {
    const deletedUser = deleteUser(req.params.id as string);

    if (!deletedUser) {
        res.status(404).json({ message: 'Usuario no encontrado' });
        return;
    }

    res.json({ message: 'Usuario eliminado correctamente', user: deletedUser });
});

export default router;
