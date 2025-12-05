<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\TaskController;
use Illuminate\Support\Facades\Route;

// Route::get('/', function () {
//     return view('welcome');
// });


// Route::get('/', function () {
//     return view('dashboard');
// })->middleware(['auth', 'verified'])->name('dashboard');
Route::get('/', function () {
    return view('dashboard');
})->name('dashboard');

Route::middleware('auth')->group(function () {
   
    Route::get('/profile', [ProfileController::class, 'index'])->name('profile.index');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
   Route::post('/profile/photo', [ProfileController::class, 'updateProfilePhoto'])
        ->name('profile.photo.update');
        Route::post('profile/photo/delete',[ProfileController::class,"removeProfilePhoto"])->name('profile.photo.delete');
    });


Route::prefix('projects')->middleware('auth')->group(function () {
    Route::get('/', [ProjectController::class, 'index'])->name('projects.index');
    Route::get('/create', [ProjectController::class, 'create'])->name('projects.create');
    Route::post('/store', [ProjectController::class, 'store'])->name('projects.store');
    Route::post('/show', [ProjectController::class, 'show'])->name('projects.show');
    Route::get('/edit/{id}', [ProjectController::class, 'edit'])->name('projects.edit');
    Route::patch('/update/{id}', [ProjectController::class, 'update'])->name('projects.update');
    Route::delete('/delete/{id}', [ProjectController::class, 'delete'])->name('projects.delete');

    Route::get('/view', [ProjectController::class, 'view'])->name('projects.view');
});
Route::prefix('tasks')->middleware('auth')->group(function () {
    Route::get('/', [TaskController::class, 'index'])->name('tasks.index');
    Route::get('/create', [TaskController::class, 'create'])->name('tasks.create');
    Route::post('/store', [TaskController::class, 'store'])->name('tasks.store');
    Route::get('/show/{id}', [TaskController::class, 'show'])->name('tasks.show');
    Route::post('/show', [ProjectController::class, 'show'])->name('projects.show');
    Route::get('/edit/{id}', [TaskController::class, 'edit'])->name('tasks.edit');
    Route::patch('/update/{id}', [TaskController::class, 'update'])->name('tasks.update');
    Route::delete('/delete/{id}', [TaskController::class, 'delete'])->name('tasks.delete');
    
    Route::get('/view', [TaskController::class, 'view'])->name('tasks.view');
    Route::patch('/status-update/{id}', [TaskController::class, 'updateStatus'])->name('tasks.updateStatus');
    Route::post('/reorder', [TaskController::class, 'reorder'])->name('tasks.reorder');

});

require __DIR__.'/auth.php';