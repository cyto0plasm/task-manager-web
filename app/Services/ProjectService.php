<?php

namespace App\Services;

use App\Models\Project;
use Illuminate\Support\Collection;

class ProjectService
{
    /**
     * Create a new class instance.
     */
    public function __construct()
    {
        //
    }
    public function getUserProjects(int $userId): Collection
{
    return Project::where('creator_id', $userId)
        ->orderBy('created_at', 'desc')
        ->get();
}

}