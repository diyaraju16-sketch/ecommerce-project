from rest_framework import permissions


class IsAdminOrReadOnly(permissions.BasePermission):
    """
    Anyone can GET (list/retrieve). Only staff/admin users can
    create, update, or delete products - this is what powers the
    Next.js admin panel's product management screen.
    """

    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return bool(request.user and request.user.is_authenticated and request.user.is_staff)
