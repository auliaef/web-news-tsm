<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\News;
use Illuminate\Support\Facades\Auth;

class NewsController extends Controller
{
    public function index()
    {
        $role = Auth::guard('sanctum')->user()?->role;
        if ($role === 'admin') {
            $news = News::all();
        } else {
            $news = News::where('status', 'published')->get;
        }

        return response()->json([
            'message' => 'List of news',
            'data' => $news
        ], 200);
    }

    public function create(Request $request)
    {
        $request->validate([
            'title' => 'required|string',
            'content' => 'required|string',
            'image' => 'required|image|mimes:jpeg,png,jpg,gif,svg',
            'category_id' => 'required|exists:categories,id'
        ]);

        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('news', 'public');
        }

        $news = News::create([
            'title' => $request->title,
            'content' => $request->content,
            'image' => $imagePath,
            'category_id' => $request->category_id,
            'status' => Auth::user()->role === 'admin' ? 'published' : 'draft',
            'author' => Auth::id(),

        ]);

        return response()->json([
            'message' => 'News created successfully',
            'news' => $news,
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $news = News::find($id);
        if (!$news) {
            return response()->json([
                'message' => 'News not found'
            ], 404);
        }

        if ($news->author !== Auth::id() && Auth::user()->role === 'admin') {
            return response()->json([
                'message' => 'Forbidden'
            ], 403);
        }

        $request->validate([
            'title' => 'sometimes|string',
            'content' => 'sometimes|string',
            'image' => 'sometimes|image|mimes:jpg,jpeg,png,gif,svg',
            'category_id' => 'sometimes|exists:categories,id',
        ]);

        $data = $request->only(['title', 'content', 'category_id']);
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('news', 'public');
            $data['image'] = $imagePath;
        }

        $news->update($data);
        return response()->json([
            'message' => 'News updated succesfully',
            'data' => $news
        ], 200);
    }

    public function delete(Request $request, $id)
    {
        $news = News::find($id);
        if (!$news) {
            return response()->json([
                'message' => 'News not found'
            ], 404);
        }

        $news->delete();
        return response()->json([
            'message' => 'News deleted succesfully'
        ], 200);
    }

    public function accept($id)
    {
        $news = News::find($id);
        if (!$news) {
            return response()->json([
                'message' => 'News not found'
            ], 404);
        }

        $news->update(['status' => 'published']);
        return response()->json([
            'message' => 'News accepted and published',
            'data' => $news
        ], 200);
    }
}
