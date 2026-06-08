import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpInterceptor, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SKIP_CONENT_TYPE } from './http-client.component';


@Injectable({
    providedIn: 'root'
})

export class HttpInterceptorService implements HttpInterceptor {
    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        if(req.context.get(SKIP_CONENT_TYPE)) {
            return next.handle(req);
        }
        if(['POST', 'PUT', 'PATCH'].includes(req.method)) {
            req = req.clone({
                headers: req.headers.set('Content-Type', 'application/json')
            });
        }
        return next.handle(req);
    }
}