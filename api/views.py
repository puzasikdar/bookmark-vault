from django.shortcuts import get_object_or_404
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Bookmark
from .serializers import BookmarkSerializer

# Get ALL bookmarks or CREATE a new one
@api_view(['GET', 'POST'])
def bookmark_list(request):
    if request.method == 'GET':
        bookmarks = Bookmark.objects.all().order_by('-created_at')
        serializer = BookmarkSerializer(bookmarks, many=True)
        return Response(serializer.data)
    
    elif request.method == 'POST':
        serializer = BookmarkSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)

# Get, UPDATE, or DELETE a specific bookmark
@api_view(['GET', 'PUT', 'DELETE'])
def bookmark_detail(request, pk):
    bookmark = get_object_or_404(Bookmark, pk=pk)
    
    if request.method == 'GET':
        serializer = BookmarkSerializer(bookmark)
        return Response(serializer.data)
    
    elif request.method == 'PUT':
        serializer = BookmarkSerializer(bookmark, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)
    
    elif request.method == 'DELETE':
        bookmark.delete()
        return Response(status=204)