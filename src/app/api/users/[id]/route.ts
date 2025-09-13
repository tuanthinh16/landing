import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

interface UserType {
    _id: string;
    username: string;
    email: string;
    role: 'admin' | 'staff' | 'user';
    isActive: boolean;
    createdAt: string;
}

interface UpdateUserData {
    username?: string;
    email?: string;
    password?: string;
    role?: 'admin' | 'staff' | 'user';
    isActive?: boolean;
}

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

// GET - Get user by ID (admin/staff only)
export async function GET(
    request: NextRequest,
    context: { params: { id: string } | Promise<{ id: string }> }
) {
    try {
        const auth = await authenticateAndAuthorize(request);
        if (auth.error) {
            return NextResponse.json({ error: auth.error }, { status: auth.status });
        }

        const params = 'then' in context.params ? await context.params : context.params;

        await dbConnect();

        const user = await User.findById(params.id).select('-password');

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        return NextResponse.json(user);

    } catch (error) {
        console.error('Get user error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}

// PUT - Update user (admin only)
export async function PUT(
    request: NextRequest,
    context: { params: { id: string } | Promise<{ id: string }> }
) {
    try {
        const auth = await authenticateAndAuthorize(request, ['admin']);
        if (auth.error) {
            return NextResponse.json({ error: auth.error }, { status: auth.status });
        }
        const params = 'then' in context.params ? await context.params : context.params;

        await dbConnect();

        const { username, email, password, role, isActive } = await request.json();

        const updateData: UpdateUserData = {};
        if (username) updateData.username = username;
        if (email) updateData.email = email;
        if (password) updateData.password = password;
        if (role !== undefined) updateData.role = role;
        if (isActive !== undefined) updateData.isActive = isActive;

        const user = await User.findByIdAndUpdate(
            params.id,
            updateData,
            { new: true, runValidators: true }
        ).select('-password');

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        return NextResponse.json(user);

    } catch (error) {
        console.error('Update user error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}

// DELETE - Delete user (admin only)
export async function DELETE(
    request: NextRequest,
    context: { params: { id: string } | Promise<{ id: string }> }
) {
    try {
        const auth = await authenticateAndAuthorize(request, ['admin']);
        if (auth.error) {
            return NextResponse.json({ error: auth.error }, { status: auth.status });
        }

        const params = 'then' in context.params ? await context.params : context.params;

        await dbConnect();

        const user = await User.findByIdAndDelete(params.id);

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        return NextResponse.json({ message: 'User deleted successfully' });

    } catch (error) {
        console.error('Delete user error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
