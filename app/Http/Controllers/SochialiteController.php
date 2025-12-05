<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Laravel\Socialite\Facades\Socialite;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class SochialiteController extends Controller
{
    public function redirect($provider){
        //  dd($provider);
    Log::info('Session id: '.session()->getId());
    Log::info('All session: '.json_encode(session()->all()));
    Log::info('Cookies: '.json_encode(request()->cookies->all()));

        return Socialite::driver($provider)->redirect();
    }
    public function callback($provider){
           $providerUser = Socialite::driver($provider)->user();
           
        //    dd($user);
        //if user already exists
        $dbUser=User::where('email',$providerUser->getEmail())->first();
        if($dbUser){
            Auth::login($dbUser);
            return redirect()->route('dashboard');
        }

        $newUser=User::create([
            'name'=>$providerUser->getName(),
            'email'=>$providerUser->getEmail(),
            'password'=>Hash::make(Str::random(20))
        ]);
        if($newUser){
            Auth::login($newUser);
            return redirect()->route('dashboard');
        }


    }
}