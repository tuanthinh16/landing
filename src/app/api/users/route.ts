import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Middleware to check authentication and authorization
async function authenticateAndAuthorize(request: NextRequest, requiredRoles: string[] = ['admin', 'staff']) {
    const authorization = request.headers.get('authorization');

    if (!authorization || !authorization.startsWith('Bearer ')) {
        return { error: 'No token provided', status: 401 };
    }

    const token = authorization.split(' ')[1];

    try {
        const decodedRaw = jwt.verify(token, JWT_SECRET);

        type JwtPayload = { userId?: string; role?: string } & Record<string, unknown>;

        const decoded = ((): JwtPayload | null => {
            if (decodedRaw && typeof decodedRaw === 'object') {
                return decodedRaw as JwtPayload;
            }
            return null;
        })();

        if (!decoded || typeof decoded.role !== 'string') {
            return { error: 'Invalid token payload', status: 401 };
        }

        if (!requiredRoles.includes(decoded.role)) {
            return { error: 'Insufficient permissions', status: 403 };
        }

        return { user: decoded, error: null };
    } catch {
        return { error: 'Invalid token', status: 401 };
    }
}

// GET - List all users (admin/staff only)
export async function GET(request: NextRequest) {
    try {
        const auth = await authenticateAndAuthorize(request);
        if (auth.error) {
            return NextResponse.json({ error: auth.error }, { status: auth.status });
        }

        await dbConnect();

        const users = await User.find({}).select('-password').sort({ createdAt: -1 });

        return NextResponse.json(users);

    } catch (error) {
        console.error('Get users error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}

// POST - Create new user (admin only)
export async function POST(request: NextRequest) {
    try {
        const auth = await authenticateAndAuthorize(request, ['admin']);
        if (auth.error) {
            return NextResponse.json({ error: auth.error }, { status: auth.status });
        }

        await dbConnect();

        const { username, email, password, role } = await request.json();

        if (!username || !email || !password) {
            return NextResponse.json(
                { error: 'Username, email, and password are required' },
                { status: 400 }
            );
        }

        // Check if user already exists
        const existingUser = await User.findOne({
            $or: [{ username }, { email }]
        });

        if (existingUser) {
            return NextResponse.json(
                { error: 'User with this username or email already exists' },
                { status: 409 }
            );
        }

        const newUser = new User({
            username,
            email,
            password,
            role: role || 'user'
        });

        await newUser.save();

        const userData = {
            id: newUser._id,
            username: newUser.username,
            email: newUser.email,
            role: newUser.role,
            isActive: newUser.isActive,
            createdAt: newUser.createdAt
        };

        return NextResponse.json(userData, { status: 201 });

    } catch (error) {
        console.error('Create user error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
