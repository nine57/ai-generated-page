from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticatedOrReadOnly
from rest_framework.response import Response
from rest_framework import status, viewsets, parsers
from django.http import JsonResponse
from rest_framework.serializers import ModelSerializer
from .models import Photo, Post, Comment


@api_view(['GET'])
@permission_classes([AllowAny])
def health_check(request):
    """서버 상태 확인 API"""
    return Response({
        'status': 'healthy',
        'message': 'Django API 서버가 정상적으로 작동 중입니다.',
        'version': '1.0.0'
    }, status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([AllowAny])
def api_info(request):
    """API 정보 조회"""
    return Response({
        'name': 'Django React Web App API',
        'version': '1.0.0',
        'description': 'Django REST Framework와 React를 사용한 웹 애플리케이션 API',
        'endpoints': {
            'health': '/api/health/',
            'info': '/api/info/',
            'admin': '/admin/',
        }
    }, status=status.HTTP_200_OK)


class PhotoSerializer(ModelSerializer):
    class Meta:
        model = Photo
        fields = ['id', 'title', 'image', 'created_at']


class PhotoViewSet(viewsets.ModelViewSet):
    queryset = Photo.objects.all()
    serializer_class = PhotoSerializer
    # permission_classes = [IsAuthenticatedOrReadOnly]
    permission_classes = []
    parser_classes = [parsers.MultiPartParser, parsers.FormParser]


class CommentSerializer(ModelSerializer):
    class Meta:
        model = Comment
        fields = ['id', 'post', 'content', 'created_at']


class PostSerializer(ModelSerializer):
    class Meta:
        model = Post
        fields = ['id', 'title', 'content', 'created_at']


class PostViewSet(viewsets.ModelViewSet):
    permission_classes = []
    queryset = Post.objects.all()
    serializer_class = PostSerializer


class CommentViewSet(viewsets.ModelViewSet):
    permission_classes = []
    queryset = Comment.objects.all()
    serializer_class = CommentSerializer