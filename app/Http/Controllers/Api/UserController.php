<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreUserRequest;
use App\Http\Requests\UpdateUserRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class UserController extends Controller
{
    /**
     * Display administrator accounts.
     */
    public function index(Request $request)
    {
        $query = User::query();

        if ($request->filled('search')) {
            $search = $request->search;

            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%");
            });
        }

        if ($request->filled('role')) {
            $query->where('role', $request->role);
        }

        if ($request->has('is_active') && $request->is_active !== '') {
            $query->where('is_active', $request->boolean('is_active'));
        }

        $users = $query
            ->orderByDesc('created_at')
            ->paginate($request->integer('per_page', 10));

        return UserResource::collection($users);
    }

    /**
     * Store a new administrator account.
     */
    public function store(StoreUserRequest $request)
    {
        $data = $request->validated();

        $data['is_active'] = $data['is_active'] ?? true;

        $user = User::create($data);

        return response()->json([
            'message' => 'Administrator account created successfully.',
            'data' => new UserResource($user),
        ], 201);
    }

    /**
     * Display an administrator account.
     */
    public function show(User $user)
    {
        return response()->json([
            'data' => new UserResource($user),
        ]);
    }

    /**
     * Update an administrator account.
     */
    public function update(UpdateUserRequest $request, User $user)
    {
        $data = $request->validated();

        $currentUser = $request->user();

        // Prevent changing your own role or account status.
        if ($currentUser->id === $user->id) {
            if (
                isset($data['role']) &&
                $data['role'] !== $user->role
            ) {
                throw ValidationException::withMessages([
                    'role' => [
                        'You cannot change your own administrator role.',
                    ],
                ]);
            }

            if (
                array_key_exists('is_active', $data) &&
                !$data['is_active']
            ) {
                throw ValidationException::withMessages([
                    'is_active' => [
                        'You cannot deactivate your own account.',
                    ],
                ]);
            }
        }

        // Protect the last active Super Admin.
        $willRemainSuperAdmin =
            ($data['role'] ?? $user->role) === 'super_admin' &&
            ($data['is_active'] ?? $user->is_active);

        $currentlySuperAdmin = $user->role === 'super_admin'
            && $user->is_active;

        if ($currentlySuperAdmin && !$willRemainSuperAdmin) {
            $activeSuperAdmins = User::where('role', 'super_admin')
                ->where('is_active', true)
                ->count();

            if ($activeSuperAdmins <= 1) {
                throw ValidationException::withMessages([
                    'role' => [
                        'You cannot deactivate or demote the last active Super Admin.',
                    ],
                ]);
            }
        }

        // Do not overwrite the existing password with an empty value.
        if (empty($data['password'] ?? null)) {
            unset($data['password']);
        }

        $user->update($data);

        return response()->json([
            'message' => 'Administrator account updated successfully.',
            'data' => new UserResource($user->fresh()),
        ]);
    }

    /**
     * Delete an administrator account.
     */
    public function destroy(Request $request, User $user)
    {
        $currentUser = $request->user();

        if ($currentUser->id === $user->id) {
            throw ValidationException::withMessages([
                'user' => [
                    'You cannot delete your own account.',
                ],
            ]);
        }

        if ($user->role === 'super_admin' && $user->is_active) {
            $activeSuperAdmins = User::where('role', 'super_admin')
                ->where('is_active', true)
                ->count();

            if ($activeSuperAdmins <= 1) {
                throw ValidationException::withMessages([
                    'user' => [
                        'You cannot delete the last active Super Admin.',
                    ],
                ]);
            }
        }

        $user->tokens()->delete();
        $user->delete();

        return response()->json([
            'message' => 'Administrator account deleted successfully.',
        ]);
    }
}
