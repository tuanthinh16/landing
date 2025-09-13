import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export async function GET(request: NextRequest) {
    try {
        const authorization = request.headers.get('authorization');

        if (!authorization || !authorization.startsWith('Bearer ')) {
            return NextResponse.json(
                { error: 'No token provided' },
                { status: 401 }
            );
        }

        const token = authorization.split(' ')[1];

        try {
            const decodedRaw = jwt.verify(token, JWT_SECRET);

            type JwtPayload = { userId: string } & Record<string, unknown>;

            const decoded = ((): JwtPayload | null => {
                if (decodedRaw && typeof decodedRaw === 'object' && 'userId' in decodedRaw) {
                    return decodedRaw as JwtPayload;
                }
                return null;
            })();

            if (!decoded) {
                return NextResponse.json(
                    { error: 'Invalid token payload' },
                    { status: 401 }
                );
            }

            await dbConnect();

            const user = await User.findById(decoded.userId).select('-password');

            if (!user || !user.isActive) {
                return NextResponse.json(
                    { error: 'User not found' },
                    { status: 404 }
                );
            }

            return NextResponse.json({
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            });

        } catch (jwtError) {
            return NextResponse.json(
                { error: 'Invalid token' },
                { status: 401 }
            );
        }

    } catch (error) {
        console.error('Verify error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
